import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "@/constants/theme";
import { useSurveyForm } from "@/state/SurveyFormContext";
import { countToday } from "@/data/surveyRepository";

export function SuccessScreen() {
  const navigation = useNavigation<any>();
  const { resetForNextSurvey } = useSurveyForm();
  const [todayCount, setTodayCount] = useState(0);

  useEffect(() => {
    countToday().then(setTodayCount).catch(() => {});
  }, []);

  const startNext = () => {
    resetForNextSurvey();
    navigation.navigate("Consent");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <View style={styles.badge}>
          <Text style={{ fontSize: 30, color: COLORS.success }}>✓</Text>
        </View>
        <Text style={styles.title}>பதிவு வெற்றிகரமாக சேமிக்கப்பட்டது</Text>
        <Text style={styles.count}>இன்று பதிவு செய்யப்பட்டவை: {todayCount}</Text>
        <Pressable onPress={startNext} style={styles.btn}>
          <Text style={styles.btnText}>புதிய பதிவு தொடங்கு ›</Text>
        </Pressable>
        <Pressable onPress={() => navigation.navigate("SyncStatus")} style={styles.syncLink}>
          <Text style={styles.syncLinkText}>Sync நிலை பார்க்க</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  center: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 24 },
  badge: { width: 80, height: 80, borderRadius: 40, backgroundColor: COLORS.successSoft, justifyContent: "center", alignItems: "center", marginBottom: 20 },
  title: { fontSize: 19, fontWeight: "700", color: COLORS.ink, textAlign: "center", marginBottom: 8 },
  count: { fontSize: 13, color: COLORS.inkSoft, marginBottom: 28 },
  btn: { paddingHorizontal: 28, paddingVertical: 14, borderRadius: 14, backgroundColor: COLORS.ink },
  btnText: { color: COLORS.white, fontWeight: "700", fontSize: 15 },
  syncLink: { marginTop: 18 },
  syncLinkText: { color: COLORS.gold, fontSize: 13, fontWeight: "600" },
});
