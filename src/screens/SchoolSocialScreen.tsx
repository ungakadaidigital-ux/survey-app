import React from "react";
import { useNavigation } from "@react-navigation/native";
import { ScreenShell } from "@/components/ScreenShell";
import { TextField } from "@/components/TextField";
import { ChoiceGroup } from "@/components/ChoiceGroup";
import { MultiChoiceGroup } from "@/components/MultiChoiceGroup";
import { YesNoToggle } from "@/components/YesNoToggle";
import { useSurveyForm } from "@/state/SurveyFormContext";
import { SCHOOL_TYPE, DIGITAL } from "@/constants/questions";
import { showSocialOrgDetail, showSchoolType } from "@/state/skipLogic";

export function SchoolSocialScreen() {
  const navigation = useNavigation<any>();
  const { form, setField, enumeratorName } = useSurveyForm();

  return (
    <ScreenShell
      title="கல்வி & சமூகம்"
      stepIndex={4}
      totalSteps={6}
      enumeratorName={enumeratorName}
      onBack={() => navigation.goBack()}
      onNext={() => navigation.navigate("Issues")}
    >
      <TextField label="உயர்கல்வி பயிலும் மாணவர்கள் எண்ணிக்கை" numeric value={form.higherEdCount} onChange={(v) => setField("higherEdCount", v)} placeholder="எண்ணிக்கை" />
      <YesNoToggle label="பெண்கள் சுய உதவி குழுவில் உள்ளனரா?" value={form.shgMember} onChange={(v) => setField("shgMember", v)} />
      {showSchoolType(form) && (
        <ChoiceGroup label="குழந்தைகள் படிக்கும் பள்ளி வகை" options={SCHOOL_TYPE} value={form.schoolType} onChange={(v) => setField("schoolType", v)} />
      )}
      <MultiChoiceGroup label="டிஜிட்டல் வசதி பயன்பாடு" options={DIGITAL} value={form.digitalUse} onChange={(v) => setField("digitalUse", v)} />
      <YesNoToggle label="சமூக சேவை அமைப்பில் பங்கு உள்ளதா?" value={form.socialOrgMember} onChange={(v) => setField("socialOrgMember", v)} />
      {showSocialOrgDetail(form) && (
        <TextField value={form.socialOrgDetail} onChange={(v) => setField("socialOrgDetail", v)} placeholder="அமைப்பு பெயர் (விருப்பம்)" />
      )}
    </ScreenShell>
  );
}
