import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "@/constants/theme";
import { SectionHeader } from "@/components/SectionHeader";
import { YesNoToggle } from "@/components/YesNoToggle";
import { useSurveyForm } from "@/state/SurveyFormContext";
import { ScreenShell } from "@/components/ScreenShell";

export function ConsentScreen() {
  const navigation = useNavigation<any>();
  const { consentGiven, setConsentGiven, futureContact, setFutureContact } = useSurveyForm();

  return (
    <ScreenShell
      onBack={() => navigation.goBack()}
      onNext={() => navigation.navigate("BasicInfo")}
      nextDisabled={consentGiven !== "ஆம்"}
    >
      <SectionHeader label="ஒப்புதல் படிவம்" />
      <Text style={styles.instruction}>
        கணக்கெடுப்பாளர் கவனத்திற்கு: கீழுள்ள வாசகத்தைப் பங்கேற்பாளருக்குப் படித்துக் காட்டி, அவர் தெரிவிக்கும் பதிலை மட்டும் பதிவு செய்யவும்.
      </Text>
      <View style={styles.card}>
        <Text style={styles.body}>
          வணக்கம். இது <Text style={{ fontWeight: "700" }}>அரசு கணக்கெடுப்பு அல்ல</Text> — சமூக மேம்பாட்டுத்
          திட்டமிடலுக்கான ஒரு சுயாதீன தகவல் சேகரிப்பு. இதில் பங்கேற்பது முழுக்க முழுக்க உங்கள் விருப்பம்.
          எந்த கேள்விக்கும் பதில் தவிர்க்கலாம். உங்கள் தகவல் பாதுகாப்பாக சேமிக்கப்பட்டு, இந்த நோக்கத்திற்கு
          மட்டுமே பயன்படுத்தப்படும்.
        </Text>
      </View>

      <YesNoToggle label="பங்கேற்பாளர் இந்தக் கணக்கெடுப்பில் பங்கேற்க ஒப்புக்கொண்டாரா?" value={consentGiven} onChange={setConsentGiven} required />
      <YesNoToggle label="எதிர்காலத்தில் தொடர்பு கொள்ள பங்கேற்பாளர் ஒப்புதல் அளித்தாரா? (விருப்பம்)" value={futureContact} onChange={setFutureContact} />

      {consentGiven === "இல்லை" && (
        <Text style={styles.warning}>⚠ ஒப்புதல் இல்லையென்றால் கணக்கெடுப்பைத் தொடர வேண்டாம். எந்தத் தகவலும் சேமிக்கப்படாது.</Text>
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  instruction: { fontSize: 13, color: COLORS.gold, fontWeight: "600", lineHeight: 19, marginBottom: 12 },
  card: { backgroundColor: COLORS.white, borderWidth: 2, borderColor: COLORS.line, borderRadius: 16, padding: 18, marginBottom: 20 },
  body: { fontSize: 14, lineHeight: 21, color: COLORS.ink },
  warning: { color: COLORS.stamp, fontSize: 12, marginTop: 8 },
});
