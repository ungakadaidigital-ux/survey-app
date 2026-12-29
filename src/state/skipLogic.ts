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
