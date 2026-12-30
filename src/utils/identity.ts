import * as Crypto from "expo-crypto";

// Client-side half of the two-layer ration-card hash. The server re-hashes this
// value with a secret pepper that never ships in the APK, so a leaked database
// cannot be brute-forced from the app's salt alone.
const APP_SALT = process.env.EXPO_PUBLIC_ID_SALT ?? "survey-v1";

export const MIN_RATION_LEN = 6;

export function normalizeRation(raw: string): string {
  return String(raw ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function normalizePhone(raw: string): string | null {
  const digits = String(raw ?? "").replace(/\D/g, "");
  const ten = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(ten) ? ten : null;
}

export async function rationIdentity(raw: string): Promise<{ rationHash: string; rationLast4: string } | null> {
  const n = normalizeRation(raw);
  if (n.length < MIN_RATION_LEN) return null;
  const rationHash = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `${APP_SALT}:${n}`);
  return { rationHash, rationLast4: n.slice(-4) };
}

export function rationFieldError(raw: string): string | null {
  if (!raw.trim()) return null;
  return normalizeRation(raw).length >= MIN_RATION_LEN ? null : `குடும்ப அட்டை எண் குறைந்தது ${MIN_RATION_LEN} எழுத்துகள் இருக்க வேண்டும்`;
}

export function phoneFieldError(raw: string): string | null {
  if (!raw.trim()) return null;
  return normalizePhone(raw) ? null : "சரியான 10 இலக்க மொபைல் எண்ணை உள்ளிடவும்";
}
