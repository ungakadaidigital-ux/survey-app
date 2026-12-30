-- Mirrors the inline migration in db.ts (schema version 2). Applied with
-- ALTER TABLE ... ADD COLUMN so existing unsynced records are preserved.
ALTER TABLE surveys ADD COLUMN contact_phone TEXT;
ALTER TABLE surveys ADD COLUMN ration_hash   TEXT;
ALTER TABLE surveys ADD COLUMN ration_last4  TEXT;
CREATE INDEX IF NOT EXISTS idx_surveys_ration_hash   ON surveys(ration_hash);
CREATE INDEX IF NOT EXISTS idx_surveys_contact_phone ON surveys(contact_phone);
