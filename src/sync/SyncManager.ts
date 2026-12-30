import * as Device from "expo-device";
import { listPending, markSynced, markFailed } from "@/data/surveyRepository";
import { postSyncBatch } from "./apiClient";
import { isOnlineNow } from "./netInfoWatcher";

const BATCH_SIZE = 20;
const BACKOFF_STEPS_MS = [30_000, 120_000, 600_000, 1_800_000]; // 30s, 2m, 10m, 30m
const MAX_AUTO_ATTEMPTS = BACKOFF_STEPS_MS.length;

export type SyncOutcome = "syncing" | "ok" | "nothing" | "offline" | "error" | "waiting";

export interface SyncStatus {
  outcome: SyncOutcome;
  synced: number;
  failed: number;
  error?: string;
}

let syncing = false;
let lastFailureAt: number | null = null;
let failureCount = 0;

let current: SyncStatus = { outcome: "nothing", synced: 0, failed: 0 };
const listeners = new Set<(s: SyncStatus) => void>();

function emit(s: SyncStatus) {
  current = s;
  listeners.forEach((l) => l(s));
}

export function getSyncStatus(): SyncStatus {
  return current;
}

export function subscribeSyncStatus(listener: (s: SyncStatus) => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getDeviceId(): string {
  // In production, persist a stable per-install UUID (e.g. via SecureStore) instead
  // of relying solely on Device.osBuildId, which can be undefined on some devices.
  return Device.osBuildId ?? Device.modelId ?? "unknown-device";
}

function backoffElapsed(): boolean {
  if (lastFailureAt === null) return true;
  const step = BACKOFF_STEPS_MS[Math.min(failureCount, BACKOFF_STEPS_MS.length - 1)];
  return Date.now() - lastFailureAt >= step;
}

function errMsg(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

export async function syncNow(force = false): Promise<SyncStatus> {
  if (syncing) return current;
  if (!force && !backoffElapsed()) return { outcome: "waiting", synced: 0, failed: 0 };

  syncing = true;
  // Emitted synchronously (before any await) so a screen opened right after
  // calling syncNow() never sees a stale result from the previous run.
  emit({ outcome: "syncing", synced: 0, failed: 0 });

  let syncedCount = 0;
  let failedCount = 0;
  let batchError: string | undefined;
  let result: SyncStatus = { outcome: "error", synced: 0, failed: 0 };

  try {
    const online = await isOnlineNow();
    if (!online) {
      result = { outcome: "offline", synced: 0, failed: 0 };
    } else {
      const deviceId = getDeviceId();

      // eslint-disable-next-line no-constant-condition
      while (true) {
        const pending = await listPending(BATCH_SIZE);
        if (pending.length === 0) break;

        try {
          const response = await postSyncBatch(deviceId, pending);
          for (const r of response.results) {
            if (r.status === "synced") {
              await markSynced(r.id, new Date().toISOString());
              syncedCount += 1;
            } else {
              await markFailed(r.id, r.message);
              failedCount += 1;
            }
          }
          failureCount = 0;
          lastFailureAt = null;
        } catch (err) {
          // Network/server-level failure for the whole batch: records stay "pending".
          failureCount = Math.min(failureCount + 1, MAX_AUTO_ATTEMPTS);
          lastFailureAt = Date.now();
          batchError = errMsg(err);
          break;
        }

        if (pending.length < BATCH_SIZE) break;
      }

      if (batchError) {
        result = { outcome: "error", synced: syncedCount, failed: failedCount, error: batchError };
      } else if (syncedCount + failedCount === 0) {
        result = { outcome: "nothing", synced: 0, failed: 0 };
      } else {
        result = { outcome: "ok", synced: syncedCount, failed: failedCount };
      }
    }
  } catch (e) {
    result = { outcome: "error", synced: syncedCount, failed: failedCount, error: errMsg(e) };
  } finally {
    syncing = false;
  }

  emit(result);
  return result;
}
