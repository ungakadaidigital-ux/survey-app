import React, { createContext, useContext, useReducer, useState, ReactNode } from "react";
import { SurveyFormState, EMPTY_FORM } from "@/types/survey.types";
import { surveyFormReducer, FormAction } from "./surveyFormReducer";

interface SurveyFormContextValue {
  form: SurveyFormState;
  dispatch: React.Dispatch<FormAction>;
  setField: (field: keyof SurveyFormState, value: string | string[]) => void;
  enumeratorName: string;
  setEnumeratorName: (v: string) => void;
  consentGiven: string; // "ஆம்" | "இல்லை" | ""
  setConsentGiven: (v: string) => void;
  futureContact: string;
  setFutureContact: (v: string) => void;
  resetForNextSurvey: () => void;
}

const SurveyFormContext = createContext<SurveyFormContextValue | undefined>(undefined);

export function SurveyFormProvider({ children }: { children: ReactNode }) {
  const [form, dispatch] = useReducer(surveyFormReducer, EMPTY_FORM);
  const [enumeratorName, setEnumeratorName] = useState("");
  const [consentGiven, setConsentGiven] = useState("");
  const [futureContact, setFutureContact] = useState("");

  const setField = (field: keyof SurveyFormState, value: string | string[]) =>
    dispatch({ type: "SET_FIELD", field, value });

  const resetForNextSurvey = () => {
    dispatch({ type: "RESET" });
    setConsentGiven("");
    setFutureContact("");
    // enumeratorName intentionally persists across surveys in the same session
  };

  return (
    <SurveyFormContext.Provider
      value={{ form, dispatch, setField, enumeratorName, setEnumeratorName, consentGiven, setConsentGiven, futureContact, setFutureContact, resetForNextSurvey }}
    >
      {children}
    </SurveyFormContext.Provider>
  );
}

export function useSurveyForm(): SurveyFormContextValue {
  const ctx = useContext(SurveyFormContext);
  if (!ctx) throw new Error("useSurveyForm must be used within a SurveyFormProvider");
  return ctx;
}
