import { SurveyFormState, EMPTY_FORM } from "@/types/survey.types";

export type FormAction =
  | { type: "SET_FIELD"; field: keyof SurveyFormState; value: string | string[] }
  | { type: "RESET" }
  | { type: "HYDRATE"; payload: SurveyFormState };

export function surveyFormReducer(state: SurveyFormState, action: FormAction): SurveyFormState {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "RESET":
      return { ...EMPTY_FORM };
    case "HYDRATE":
      return { ...action.payload };
    default:
      return state;
  }
}
