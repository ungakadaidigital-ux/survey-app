import { StoredSurvey, SyncResponse } from "@/types/survey.types";

const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL ?? "https://survey-backend-ndqs.onrender.com";

const DEVICE_TOKEN = process.env.EXPO_PUBLIC_DEVICE_TOKEN ?? "";

// Render free tier cold start can take 30-60s
const REQUEST_TIMEOUT_MS = 60_000;

interface SyncPayloadSurvey {
  id: string;
  created_at: string;
  enumerator_name: string;
  district: string;
  constituency: string;
  village: string;
  consent_given: boolean;
  future_contact_consent: boolean;
  answers: Record<string, unknown>;
}

export class SyncError extends Error {
  constructor(
    message: string,
    public readonly kind: "config" | "timeout" | "network" | "http",
    public readonly status?: number
  ) {
    super(message);
    this.name = "SyncError";
  }
}

function toPayload(survey: StoredSurvey): SyncPayloadSurvey {
  return {
    id: survey.id,
    created_at: survey.created_at,
    enumerator_name: survey.enumerator_name,
    district: survey.district,
    constituency: survey.constituency,
    village: survey.village,
    consent_given: Boolean(survey.consent_given),
    future_contact_consent: Boolean(survey.future_contact_consent),
    answers: JSON.parse(survey.payload_json),
  };
}

export async function postSyncBatch(
  deviceId: string,
  surveys: StoredSurvey[]
): Promise<SyncResponse> {
  if (!DEVICE_TOKEN) {
    throw new SyncError("EXPO_PUBLIC_DEVICE_TOKEN is not set", "config");
  }

  const body = {
    device_id: deviceId,
    surveys: surveys.map(toPayload),
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/surveys/sync`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // MVP shared-secret auth — see survey-backend/src/middleware/deviceAuth.js
        // for the upgrade path to per-enumerator Supabase Auth JWTs.
        "X-Device-Token": DEVICE_TOKEN,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new SyncError(
        `Sync request failed with status ${res.status}`,
        "http",
        res.status
      );
    }
    return (await res.json()) as SyncResponse;
  } catch (err) {
    if (err instanceof SyncError) throw err;
    if (err instanceof Error && err.name === "AbortError") {
      throw new SyncError("Sync request timed out", "timeout");
    }
    throw new SyncError(
      err instanceof Error ? err.message : "Network error",
      "network"
    );
  } finally {
    clearTimeout(timer);
  }
}
