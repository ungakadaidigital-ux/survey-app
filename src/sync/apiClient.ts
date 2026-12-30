import { StoredSurvey, SyncResponse } from "@/types/survey.types";

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

interface SyncPayloadSurvey {
  id: string;
  created_at: string;
  enumerator_name: string;
  district: string;
  constituency: string;
  village: string;
  consent_given: boolean;
  future_contact_consent: boolean;
  contact_phone: string | null;
  ration_hash: string | null;
  ration_last4: string | null;
  answers: Record<string, unknown>;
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
    contact_phone: survey.contact_phone ?? null,
    ration_hash: survey.ration_hash ?? null,
    ration_last4: survey.ration_last4 ?? null,
    answers: JSON.parse(survey.payload_json),
  };
}

export async function postSyncBatch(deviceId: string, surveys: StoredSurvey[]): Promise<SyncResponse> {
  if (!API_BASE_URL) {
    throw new Error("EXPO_PUBLIC_API_BASE_URL is not set in this build");
  }

  const body = {
    device_id: deviceId,
    surveys: surveys.map(toPayload),
  };

  const res = await fetch(`${API_BASE_URL}/api/v1/surveys/sync`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // MVP shared-secret auth — see survey-backend/src/middleware/deviceAuth.js
      // for the upgrade path to per-enumerator Supabase Auth JWTs.
      "X-Device-Token": process.env.EXPO_PUBLIC_DEVICE_TOKEN ?? "",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`Sync request failed with status ${res.status}`);
  }
  return res.json();
}
