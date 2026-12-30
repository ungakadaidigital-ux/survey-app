import { SurveyFormState } from "@/types/survey.types";

// Pure functions only — no side effects, easy to unit-test independently of any screen.
// Mirrors the conditional rendering in the browser prototype exactly.

export function showDisabledSupport(form: SurveyFormState): boolean {
  return form.hasDisabled === "ஆம்";
}

export function showHouseTypeAndAge(form: SurveyFormState): boolean {
  return form.ownership === "சொந்தம்";
}

export function showLandDetail(form: SurveyFormState): boolean {
  return form.hasLand === "ஆம்";
}

export function showDebtSource(form: SurveyFormState): boolean {
  return form.hasDebt === "ஆம்";
}

export function showSocialOrgDetail(form: SurveyFormState): boolean {
  return form.socialOrgMember === "ஆம்";
}

export function showIssuesOther(form: SurveyFormState): boolean {
  return form.issues.includes("மற்றவை");
}

export function showSupportOther(form: SurveyFormState): boolean {
  return form.support.includes("மற்றவை");
}

// School type is a question about the household's children under 18, so it is
// asked only when the children count entered on the family screen is above zero.
export function showSchoolType(form: SurveyFormState): boolean {
  return Number(form.childrenUnder18) > 0;
}

// Clears answers whose follow-up question is currently hidden, so a value typed
// before the enumerator changed an earlier answer is never saved or synced.
export function sanitizeForm(form: SurveyFormState): SurveyFormState {
  const out: SurveyFormState = { ...form };
  if (!showDisabledSupport(form)) out.disabledSupport = "";
  if (!showHouseTypeAndAge(form)) {
    out.houseType = "";
    out.houseAge = "";
  }
  if (!showLandDetail(form)) out.landDetail = "";
  if (!showDebtSource(form)) out.debtSource = "";
  if (!showSocialOrgDetail(form)) out.socialOrgDetail = "";
  if (!showIssuesOther(form)) out.issuesOther = "";
  if (!showSupportOther(form)) out.supportOther = "";
  if (form.occupation !== "மற்றவை") out.occupationOther = "";
  if (!showSchoolType(form)) out.schoolType = "";
  return out;
}

// Per-screen "can I move forward" checks — required-field gates.
export function basicScreenValid(form: SurveyFormState): boolean {
  return Boolean(form.district && form.headName.trim() && form.gender && form.age);
}
export function familyScreenValid(form: SurveyFormState): boolean {
  return Boolean(form.familySize);
}
export function housingScreenValid(form: SurveyFormState): boolean {
  return Boolean(form.ownership);
}
export function economicScreenValid(form: SurveyFormState): boolean {
  return Boolean(form.incomeBand);
}
