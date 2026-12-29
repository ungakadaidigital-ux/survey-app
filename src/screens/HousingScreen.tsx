import React from "react";
import { useNavigation } from "@react-navigation/native";
import { ScreenShell } from "@/components/ScreenShell";
import { TextField } from "@/components/TextField";
import { ChoiceGroup } from "@/components/ChoiceGroup";
import { YesNoToggle } from "@/components/YesNoToggle";
import { useSurveyForm } from "@/state/SurveyFormContext";
import { OWNERSHIP, HOUSE_TYPE, WATER } from "@/constants/questions";
import { housingScreenValid, showHouseTypeAndAge } from "@/state/skipLogic";

export function HousingScreen() {
  const navigation = useNavigation<any>();
  const { form, setField, enumeratorName } = useSurveyForm();

  return (
    <ScreenShell
      title="வீட்டு நிலைமை"
      stepIndex={2}
      totalSteps={6}
      enumeratorName={enumeratorName}
      onBack={() => navigation.goBack()}
      onNext={() => navigation.navigate("Economic")}
      nextDisabled={!housingScreenValid(form)}
    >
      <ChoiceGroup label="வீட்டு உரிமை" required options={OWNERSHIP} value={form.ownership} onChange={(v) => setField("ownership", v)} />
      {showHouseTypeAndAge(form) && (
        <>
          <ChoiceGroup label="வீட்டு வகை" options={HOUSE_TYPE} value={form.houseType} onChange={(v) => setField("houseType", v)} />
          <TextField label="வீடு கட்டி எத்தனை வருடங்கள்?" numeric value={form.houseAge} onChange={(v) => setField("houseAge", v)} placeholder="வருடங்கள்" />
        </>
      )}
      <ChoiceGroup label="குடிநீர் வசதி" options={WATER} value={form.water} onChange={(v) => setField("water", v)} />
      <YesNoToggle label="மின்சாரம் உள்ளதா?" value={form.electricity} onChange={(v) => setField("electricity", v)} />
      <YesNoToggle label="கழிப்பறை வசதி உள்ளதா?" value={form.toilet} onChange={(v) => setField("toilet", v)} />
    </ScreenShell>
  );
}
