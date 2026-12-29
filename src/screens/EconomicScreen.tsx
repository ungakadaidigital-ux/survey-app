import React from "react";
import { useNavigation } from "@react-navigation/native";
import { ScreenShell } from "@/components/ScreenShell";
import { TextField } from "@/components/TextField";
import { ChoiceGroup } from "@/components/ChoiceGroup";
import { MultiChoiceGroup } from "@/components/MultiChoiceGroup";
import { YesNoToggle } from "@/components/YesNoToggle";
import { useSurveyForm } from "@/state/SurveyFormContext";
import { INCOME_BAND, INCOME_SOURCE, VEHICLE, DEBT_SOURCE } from "@/constants/questions";
import { economicScreenValid, showLandDetail, showDebtSource } from "@/state/skipLogic";

export function EconomicScreen() {
  const navigation = useNavigation<any>();
  const { form, setField, enumeratorName } = useSurveyForm();

  return (
    <ScreenShell
      title="பொருளாதாரம்"
      stepIndex={3}
      totalSteps={6}
      enumeratorName={enumeratorName}
      onBack={() => navigation.goBack()}
      onNext={() => navigation.navigate("SchoolSocial")}
      nextDisabled={!economicScreenValid(form)}
    >
      <ChoiceGroup label="மாதாந்திர சராசரி வருமானம் (₹)" required options={INCOME_BAND} value={form.incomeBand} onChange={(v) => setField("incomeBand", v)} />
      <MultiChoiceGroup label="முக்கிய வருவாய் மூலங்கள்" options={INCOME_SOURCE} value={form.incomeSource} onChange={(v) => setField("incomeSource", v)} />
      <MultiChoiceGroup label="வாகனம் உள்ளதா?" options={VEHICLE} value={form.vehicle} onChange={(v) => setField("vehicle", v)} />

      <YesNoToggle label="நிலம் உள்ளதா?" value={form.hasLand} onChange={(v) => setField("hasLand", v)} />
      {showLandDetail(form) && (
        <TextField value={form.landDetail} onChange={(v) => setField("landDetail", v)} placeholder="அளவு மற்றும் வகை (விவசாயம்/வீட்டு நிலம்/காலி நிலம்)" />
      )}

      <YesNoToggle label="கடன் உள்ளதா?" value={form.hasDebt} onChange={(v) => setField("hasDebt", v)} />
      {showDebtSource(form) && (
        <ChoiceGroup label="கடன் மூலம்" options={DEBT_SOURCE} value={form.debtSource} onChange={(v) => setField("debtSource", v)} />
      )}

      <TextField label="வேலை இழந்தவர்கள் உள்ளனரா? (எண்ணிக்கை)" numeric value={form.unemployedCount} onChange={(v) => setField("unemployedCount", v)} placeholder="எண்ணிக்கை" />
    </ScreenShell>
  );
}
