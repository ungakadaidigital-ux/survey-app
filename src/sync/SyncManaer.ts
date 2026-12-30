import * as Device from "expo-device";
import { listPending, markSynced, markFailed } from "@/data/surveyRepository";
import { postSyncBatch } from "./apiClient";
import { isOnlineNow } from "./netInfoWatcher";

const BATCH_SIZE = 20;
const BACKOFF_STEPS_MS = [30_000, 120_000, 600_000, 1_800_000]; // 30s, 2m, 10m, 30m
const MAX_AUTO_ATTEMPTS = BACKOFF_STEPS_MS.length;

let syncing = false;
let lastFailureAt: number | null = null;
let failureCount = 0;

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

export async function syncNow(force = false): Promise<{ synced: number; failed: number }> {
  if (syncing) return { synced: 0, failed: 0 };
  if (!force && !backoffElapsed()) return { synced: 0, failed: 0 };

  const online = await isOnlineNow();
  if (!online) return { synced: 0, failed: 0 };

  syncing = true;
  let syncedCount = 0;
  let failedCount = 0;

  try {
    const deviceId = getDeviceId();

    // eslint-disable-next-line no-constant-condition
    while (true) {
      const pending = await listPending(BATCH_SIZE);
      if (pending.length === 0) break;

      try {
        const response = await postSyncBatch(deviceId, pending);
        for (const result of response.results) {
          if (result.status === "synced") {
            await markSynced(result.id, new Date().toISOString());
            syncedCount += 1;
          } else {
            await markFailed(result.id, result.message);
            failedCount += 1;
          }
        }
        failureCount = 0;
        lastFailureAt = null;
      } catch (err) {
        // Network/server-level failure for the whole batch — don't mark individual
        // records failed (they're still "pending", will retry next window).
        failureCount = Math.min(failureCount + 1, MAX_AUTO_ATTEMPTS);
        lastFailureAt = Date.now();
        break;
      }

      if (pending.length < BATCH_SIZE) break; // no more pages
    }
  } finally {
    syncing = false;
  }

  return { synced: syncedCount, failed: failedCount };
}
