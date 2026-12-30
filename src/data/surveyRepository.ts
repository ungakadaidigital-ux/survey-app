import { getDb } from "./db";
import { StoredSurvey } from "@/types/survey.types";

export async function insertSurvey(survey: Omit<StoredSurvey, "synced_status" | "synced_at" | "sync_attempts" | "last_sync_error">) {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO surveys
      (id, created_at, updated_at, enumerator_name, device_id, district, constituency, village,
       consent_given, future_contact_consent, payload_json, synced_status, sync_attempts, app_version,
       contact_phone, ration_hash, ration_last4)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 0, ?, ?, ?, ?)`,
    [
      survey.id,
      survey.created_at,
      survey.updated_at,
      survey.enumerator_name,
      survey.device_id,
      survey.district,
      survey.constituency,
      survey.village,
      survey.consent_given,
      survey.future_contact_consent,
      survey.payload_json,
      survey.app_version,
      survey.contact_phone,
      survey.ration_hash,
      survey.ration_last4,
    ]
  );
}

export async function countToday(): Promise<number> {
  const db = await getDb();
  const todayPrefix = new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
  const row = await db.getFirstAsync<{ c: number }>(
    "SELECT COUNT(*) as c FROM surveys WHERE substr(created_at, 1, 10) = ?",
    [todayPrefix]
  );
  return row?.c ?? 0;
}

export async function listPending(limit = 20): Promise<StoredSurvey[]> {
  const db = await getDb();
  return db.getAllAsync<StoredSurvey>(
    "SELECT * FROM surveys WHERE synced_status = 'pending' ORDER BY created_at ASC LIMIT ?",
    [limit]
  );
}

export async function markSynced(id: string, syncedAt: string) {
  const db = await getDb();
  await db.runAsync(
    "UPDATE surveys SET synced_status = 'synced', synced_at = ?, last_sync_error = NULL, contact_phone = NULL WHERE id = ?",
    [syncedAt, id]
  );
}

export async function markFailed(id: string, error: string) {
  const db = await getDb();
  await db.runAsync(
    "UPDATE surveys SET synced_status = 'failed', sync_attempts = sync_attempts + 1, last_sync_error = ? WHERE id = ?",
    [error, id]
  );
}

export async function requeue(id: string) {
  // used when the user taps "retry" on a failed record
  const db = await getDb();
  await db.runAsync("UPDATE surveys SET synced_status = 'pending' WHERE id = ?", [id]);
}

export async function syncCounts(): Promise<{ pending: number; synced: number; failed: number }> {
  const db = await getDb();
  const rows = await db.getAllAsync<{ synced_status: string; c: number }>(
    "SELECT synced_status, COUNT(*) as c FROM surveys GROUP BY synced_status"
  );
  const out = { pending: 0, synced: 0, failed: 0 };
  for (const r of rows) {
    if (r.synced_status === "pending") out.pending = r.c;
    if (r.synced_status === "synced") out.synced = r.c;
    if (r.synced_status === "failed") out.failed = r.c;
  }
  return out;
}

// Offline duplicate warning: has this device already stored a survey with the
// same ration-card hash or contact phone? (Phone numbers are cleared from the
// device once synced, so the server performs the cross-device check.)
export async function findLocalDuplicate(rationHash: string | null, phone: string | null): Promise<boolean> {
  if (!rationHash && !phone) return false;
  const db = await getDb();
  const clauses: string[] = [];
  const params: string[] = [];
  if (rationHash) {
    clauses.push("ration_hash = ?");
    params.push(rationHash);
  }
  if (phone) {
    clauses.push("contact_phone = ?");
    params.push(phone);
  }
  const row = await db.getFirstAsync<{ id: string }>(
    `SELECT id FROM surveys WHERE ${clauses.join(" OR ")} LIMIT 1`,
    params
  );
  return Boolean(row);
}
