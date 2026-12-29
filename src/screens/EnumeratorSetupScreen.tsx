import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "@/constants/theme";
import { TextField } from "@/components/TextField";
import { useSurveyForm } from "@/state/SurveyFormContext";
import { countToday } from "@/data/surveyRepository";

export function EnumeratorSetupScreen() {
  const navigation = useNavigation<any>();
  const { enumeratorName, setEnumeratorName } = useSurveyForm();
  const [todayCount, setTodayCount] = useState(0);

  useEffect(() => {
    countToday().then(setTodayCount).catch(() => {});
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <View style={styles.badge}>
          <Text style={{ fontSize: 28 }}>📘</Text>
        </View>
        <Text style={styles.title}>புள்ளிவிவரக் கணக்கெடுப்பு பதிவேடு</Text>
        <Text style={styles.subtitle}>சமூக-பொருளாதார தகவல் சேகரிப்பு</Text>

        <View style={styles.form}>
          <TextField label="கணக்கெடுப்பாளர் பெயர்" required value={enumeratorName} onChange={setEnumeratorName} placeholder="உங்கள் பெயரை உள்ளிடவும்" />
        </View>

        <Pressable
          disabled={!enumeratorName.trim()}
          onPress={() => navigation.navigate("Consent")}
          style={[styles.startBtn, !enumeratorName.trim() && styles.startBtnDisabled]}
        >
          <Text style={styles.startBtnText}>தொடங்கு</Text>
        </Pressable>

        <Text style={styles.count}>இன்று பதிவு செய்யப்பட்டவை: {todayCount}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  center: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 24 },
  badge: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.ink, justifyContent: "center", alignItems: "center", marginBottom: 16 },
  title: { fontSize: 22, fontWeight: "700", color: COLORS.ink, textAlign: "center" },
  subtitle: { fontSize: 13, color: COLORS.inkSoft, marginTop: 4, marginBottom: 32 },
  form: { width: "100%", maxWidth: 360 },
  startBtn: { marginTop: 8, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 14, backgroundColor: COLORS.stamp },
  startBtnDisabled: { opacity: 0.4 },
  startBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 },
  count: { marginTop: 24, fontSize: 12, color: COLORS.inkSoft },
});
