import React from "react";
import { useNavigation } from "@react-navigation/native";
import { ScreenShell } from "@/components/ScreenShell";
import { TextField } from "@/components/TextField";
import { YesNoToggle } from "@/components/YesNoToggle";
import { MultiChoiceGroup } from "@/components/MultiChoiceGroup";
import { useSurveyForm } from "@/state/SurveyFormContext";
import { SCHEMES_AID, SCHEMES_CARD } from "@/constants/questions";
import { familyScreenValid, showDisabledSupport } from "@/state/skipLogic";

export function FamilyAidScreen() {
  const navigation = useNavigation<any>();
  const { form, setField, enumeratorName } = useSurveyForm();

  return (
    <ScreenShell
      title="குடும்பம் & உதவி"
      stepIndex={1}
      totalSteps={6}
      enumeratorName={enumeratorName}
      onBack={() => navigation.goBack()}
      onNext={() => navigation.navigate("Housing")}
      nextDisabled={!familyScreenValid(form)}
    >
      <TextField label="குடும்ப உறுப்பினர்கள் மொத்தம்" required numeric value={form.familySize} onChange={(v) => setField("familySize", v)} placeholder="எண்ணிக்கை" />
      <TextField label="18 வயதிற்குள் குழந்தைகள்" numeric value={form.childrenUnder18} onChange={(v) => setField("childrenUnder18", v)} placeholder="எண்ணிக்கை" />
      <TextField label="60 வயதுக்கு மேல் முதியோர்" numeric value={form.eldersOver60} onChange={(v) => setField("eldersOver60", v)} placeholder="எண்ணிக்கை" />
      <YesNoToggle label="வீட்டில் ஊனமுற்றோர் உள்ளனரா?" value={form.hasDisabled} onChange={(v) => setField("hasDisabled", v)} />
      {showDisabledSupport(form) && (
        <TextField label="என்ன வகை உதவி பெறுகிறார்கள்?" value={form.disabledSupport} onChange={(v) => setField("disabledSupport", v)} placeholder="உதவி தொகை / சான்றிதழ் விவரம்" />
      )}
      <MultiChoiceGroup label="அரசு உதவித் திட்டங்கள் பெறுபவர்கள் உள்ளனரா?" options={SCHEMES_AID} value={form.govtAid} onChange={(v) => setField("govtAid", v)} />
      <MultiChoiceGroup label="நலத்திட்டங்கள் / கார்டுகள்" options={SCHEMES_CARD} value={form.schemeCards} onChange={(v) => setField("schemeCards", v)} />
    </ScreenShell>
  );
}
