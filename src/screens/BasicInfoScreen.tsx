import React from "react";
import { Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "@/constants/theme";
import { ScreenShell } from "@/components/ScreenShell";
import { TextField } from "@/components/TextField";
import { ChoiceGroup } from "@/components/ChoiceGroup";
import { DistrictPicker } from "@/components/DistrictPicker";
import { useSurveyForm } from "@/state/SurveyFormContext";
import { EDUCATION, OCCUPATION } from "@/constants/questions";
import { basicScreenValid } from "@/state/skipLogic";
import { phoneFieldError, rationFieldError } from "@/utils/identity";

export function BasicInfoScreen() {
  const navigation = useNavigation<any>();
  const { form, setField, enumeratorName, futureContact } = useSurveyForm();

  const canContact = futureContact === "ஆம்";
  const rationError = rationFieldError(form.rationNumber);
  const phoneError = canContact ? phoneFieldError(form.contactPhone) : null;

  return (
    <ScreenShell
      title="அடிப்படை தகவல்"
      stepIndex={0}
      totalSteps={6}
      enumeratorName={enumeratorName}
      onBack={() => navigation.goBack()}
      onNext={() => navigation.navigate("FamilyAid")}
      nextDisabled={!basicScreenValid(form) || Boolean(rationError) || Boolean(phoneError)}
    >
      <DistrictPicker value={form.district} onChange={(v) => setField("district", v)} />
      <TextField label="தொகுதி (Assembly Constituency)" value={form.constituency} onChange={(v) => setField("constituency", v)} placeholder="தொகுதி பெயர்" />
      <TextField label="ஊர்/வார்டு" value={form.village} onChange={(v) => setField("village", v)} placeholder="ஊர் / வார்டு பெயர்" />
      <TextField label="குடும்பத் தலைவர் பெயர்" required value={form.headName} onChange={(v) => setField("headName", v)} placeholder="பெயர்" />
      <ChoiceGroup label="பாலினம்" required options={["ஆண்", "பெண்", "பிற்பாலினம்"]} value={form.gender} onChange={(v) => setField("gender", v)} />
      <TextField label="வயது" required numeric value={form.age} onChange={(v) => setField("age", v)} placeholder="வயது" />
      <ChoiceGroup label="கல்வி தகுதி" options={EDUCATION} value={form.education} onChange={(v) => setField("education", v)} />
      <ChoiceGroup label="தொழில்" options={OCCUPATION} value={form.occupation} onChange={(v) => setField("occupation", v)} />
      {form.occupation === "மற்றவை" && (
        <TextField value={form.occupationOther} onChange={(v) => setField("occupationOther", v)} placeholder="குறிப்பிடவும்" />
      )}

      <TextField
        label="குடும்ப அட்டை எண் (விருப்பம்)"
        value={form.rationNumber}
        onChange={(v) => setField("rationNumber", v)}
        placeholder="இரட்டைப் பதிவைத் தவிர்க்க மட்டும்"
      />
      {rationError ? <Text style={{ color: COLORS.stamp, fontSize: 12, marginTop: -14, marginBottom: 18 }}>{rationError}</Text> : null}

      {canContact && (
        <>
          <TextField
            label="தொடர்பு மொபைல் எண் (விருப்பம்)"
            numeric
            value={form.contactPhone}
            onChange={(v) => setField("contactPhone", v)}
            placeholder="10 இலக்க எண்"
          />
          {phoneError ? <Text style={{ color: COLORS.stamp, fontSize: 12, marginTop: -14, marginBottom: 18 }}>{phoneError}</Text> : null}
        </>
      )}
    </ScreenShell>
  );
}
