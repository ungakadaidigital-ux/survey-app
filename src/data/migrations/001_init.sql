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
