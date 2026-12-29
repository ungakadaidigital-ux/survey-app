import React from "react";
import { useNavigation } from "@react-navigation/native";
import { ScreenShell } from "@/components/ScreenShell";
import { MultiChoiceGroup } from "@/components/MultiChoiceGroup";
import { VoiceTextField } from "@/components/VoiceTextField";
import { useSurveyForm } from "@/state/SurveyFormContext";
import { ISSUES, SUPPORT } from "@/constants/questions";
import { showIssuesOther, showSupportOther } from "@/state/skipLogic";

export function IssuesScreen() {
  const navigation = useNavigation<any>();
  const { form, setField, enumeratorName } = useSurveyForm();

  return (
    <ScreenShell
      title="பிரச்சினை & எதிர்பார்ப்பு"
      stepIndex={5}
      totalSteps={6}
      enumeratorName={enumeratorName}
      onBack={() => navigation.goBack()}
      onNext={() => navigation.navigate("Review")}
      nextLabel="இறுதிப் பார்வை"
    >
      <MultiChoiceGroup label="முக்கிய பிரச்சினைகள் (3 வரை தேர்வு செய்யவும்)" options={ISSUES} value={form.issues} onChange={(v) => setField("issues", v)} max={3} />
      {showIssuesOther(form) && (
        <VoiceTextField value={form.issuesOther} onChange={(v) => setField("issuesOther", v)} placeholder="வேறு பிரச்சினை..." />
      )}

      <MultiChoiceGroup label="எதிர்பார்க்கும் ஆதரவு / மாற்றம்" options={SUPPORT} value={form.support} onChange={(v) => setField("support", v)} />
      {showSupportOther(form) && (
        <VoiceTextField value={form.supportOther} onChange={(v) => setField("supportOther", v)} placeholder="வேறு எதிர்பார்ப்பு..." />
      )}
    </ScreenShell>
  );
}
