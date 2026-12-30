export type ChoiceType = "text" | "number" | "single_choice" | "multi_choice" | "boolean";

export interface QuestionOptionMeta {
  otherKey?: string; // if "மற்றவை" is selected, which field holds the free-text value
}

export interface SurveyFormState {
  district: string;
  constituency: string;
  village: string;
  headName: string;
  gender: string;
  age: string;
  education: string;
  occupation: string;
  occupationOther: string;
  familySize: string;
  childrenUnder18: string;
  eldersOver60: string;
  hasDisabled: string; // "ஆம்" | "இல்லை" | ""
  disabledSupport: string;
  govtAid: string[];
  schemeCards: string[];
  ownership: string;
  houseType: string;
  houseAge: string;
  water: string;
  electricity: string;
  toilet: string;
  incomeBand: string;
  incomeSource: string[];
  vehicle: string[];
  hasLand: string;
  landDetail: string;
  hasDebt: string;
  debtSource: string;
  unemployedCount: string;
  higherEdCount: string;
  shgMember: string;
  schoolType: string;
  digitalUse: string[];
  socialOrgMember: string;
  socialOrgDetail: string;
  issues: string[];
  issuesOther: string;
  support: string[];
  supportOther: string;
  // Identity fields: kept in memory only; never written into payload_json.
  contactPhone: string;
  rationNumber: string;
}

export const EMPTY_FORM: SurveyFormState = {
  district: "", constituency: "", village: "",
  headName: "", gender: "", age: "", education: "", occupation: "", occupationOther: "",
  familySize: "", childrenUnder18: "", eldersOver60: "",
  hasDisabled: "", disabledSupport: "",
  govtAid: [], schemeCards: [],
  ownership: "", houseType: "", houseAge: "",
  water: "", electricity: "", toilet: "",
  incomeBand: "", incomeSource: [], vehicle: [],
  hasLand: "", landDetail: "", hasDebt: "", debtSource: "",
  unemployedCount: "", higherEdCount: "", shgMember: "",
  schoolType: "", digitalUse: [],
  socialOrgMember: "", socialOrgDetail: "",
  issues: [], issuesOther: "", support: [], supportOther: "",
  contactPhone: "", rationNumber: "",
};

export interface StoredSurvey {
  id: string;
  created_at: string;
  updated_at: string;
  enumerator_name: string;
  device_id: string;
  district: string;
  constituency: string;
  village: string;
  consent_given: 0 | 1;
  future_contact_consent: 0 | 1;
  payload_json: string; // JSON.stringify(SurveyFormState)
  synced_status: "pending" | "synced" | "failed";
  synced_at: string | null;
  sync_attempts: number;
  last_sync_error: string | null;
  app_version: string | null;
  contact_phone: string | null;
  ration_hash: string | null;
  ration_last4: string | null;
}

export type SyncResultItem =
  | { id: string; status: "synced" }
  | { id: string; status: "error"; message: string };

export interface SyncResponse {
  results: SyncResultItem[];
}
