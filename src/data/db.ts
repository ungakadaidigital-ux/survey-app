import * as SQLite from "expo-sqlite";

const DB_NAME = "survey.db";
const SCHEMA_VERSION = 2;

// The migration SQL is inlined (rather than read from the .sql file at runtime)
// because Expo doesn't ship a filesystem read for bundled assets by default.
// Keep data/migrations/001_init.sql as the source of truth and copy changes here
// when you add migration 002, 003, etc.
const MIGRATION_001 = `
CREATE TABLE IF NOT EXISTS surveys (
  id                      TEXT PRIMARY KEY,
  created_at              TEXT NOT NULL,
  updated_at              TEXT NOT NULL,
  enumerator_name         TEXT NOT NULL,
  device_id               TEXT NOT NULL,
  district                TEXT,
  constituency            TEXT,
  village                 TEXT,
  consent_given           INTEGER NOT NULL DEFAULT 0,
  future_contact_consent  INTEGER NOT NULL DEFAULT 0,
  payload_json            TEXT NOT NULL,
  synced_status           TEXT NOT NULL DEFAULT 'pending',
  synced_at               TEXT,
  sync_attempts           INTEGER NOT NULL DEFAULT 0,
  last_sync_error         TEXT,
  app_version              TEXT
);
CREATE INDEX IF NOT EXISTS idx_surveys_created_at    ON surveys(created_at);
CREATE INDEX IF NOT EXISTS idx_surveys_synced_status ON surveys(synced_status);
CREATE TABLE IF NOT EXISTS meta (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`;

let dbInstance: SQLite.SQLiteDatabase | null = null;

export async function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (dbInstance) return dbInstance;
  dbInstance = await SQLite.openDatabaseAsync(DB_NAME);
  await runMigrations(dbInstance);
  return dbInstance;
}

async function addColumnIfMissing(db: SQLite.SQLiteDatabase, table: string, column: string, ddl: string) {
  const cols = await db.getAllAsync<{ name: string }>(`PRAGMA table_info(${table})`);
  if (!cols.some((c) => c.name === column)) {
    await db.execAsync(`ALTER TABLE ${table} ADD COLUMN ${column} ${ddl}`);
  }
}

async function runMigrations(db: SQLite.SQLiteDatabase) {
  await db.execAsync(MIGRATION_001);
  const row = await db.getFirstAsync<{ value: string }>(
    "SELECT value FROM meta WHERE key = 'schema_version'"
  );
  const version = Number(row?.value ?? 0);

  // Migration 002: identity columns (contact phone, ration-card hash + last 4).
  // ALTER TABLE ADD COLUMN keeps every existing, not-yet-synced record intact.
  if (version < 2) {
    await addColumnIfMissing(db, "surveys", "contact_phone", "TEXT");
    await addColumnIfMissing(db, "surveys", "ration_hash", "TEXT");
    await addColumnIfMissing(db, "surveys", "ration_last4", "TEXT");
    await db.execAsync(
      "CREATE INDEX IF NOT EXISTS idx_surveys_ration_hash ON surveys(ration_hash);" +
        "CREATE INDEX IF NOT EXISTS idx_surveys_contact_phone ON surveys(contact_phone);"
    );
  }

  if (version < SCHEMA_VERSION) {
    await db.runAsync("INSERT OR REPLACE INTO meta (key, value) VALUES ('schema_version', ?)", [
      String(SCHEMA_VERSION),
    ]);
  }
}
