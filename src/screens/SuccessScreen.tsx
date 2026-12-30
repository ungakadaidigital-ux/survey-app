import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "@/constants/theme";
import { useSurveyForm } from "@/state/SurveyFormContext";
import { countToday } from "@/data/surveyRepository";
import { getSyncStatus, subscribeSyncStatus, SyncStatus } from "@/sync/SyncManager";

function syncMessage(s: SyncStatus): { text: string; color: string } {
  switch (s.outcome) {
    case "syncing":
      return { text: "சர்வருக்கு அனுப்பப்படுகிறது…", color: COLORS.inkSoft };
    case "ok":
      return s.failed > 0
        ? { text: "⚠ சில பதிவுகளைச் சர்வர் ஏற்கவில்லை. Sync நிலையைப் பார்க்கவும்.", color: COLORS.stamp }
        : { text: "✓ சர்வரில் பதிவேற்றப்பட்டது", color: COLORS.success };
    case "nothing":
      return { text: "பதிவேற்ற வேண்டிய பதிவுகள் இல்லை", color: COLORS.inkSoft };
    case "offline":
      return { text: "இணையம் இல்லை. பதிவு சாதனத்தில் பாதுகாப்பாக உள்ளது; இணையம் கிடைத்ததும் தானாக sync ஆகும்.", color: COLORS.gold };
    case "waiting":
      return { text: "பதிவு சாதனத்தில் பாதுகாப்பாக உள்ளது; விரைவில் மீண்டும் முயற்சிக்கப்படும்.", color: COLORS.gold };
    case "error":
    default:
      return {
        text: "சர்வருடன் இணைக்க முடியவில்லை. பதிவு சாதனத்தில் பாதுகாப்பாக உள்ளது. ஆப் திறக்கும்போதும் இணையம் மீண்டும் வரும்போதும் முயற்சிக்கப்படும்; \"Sync நிலை\" திரையில் இப்போதே முயற்சிக்கலாம்.",
        color: COLORS.stamp,
      };
  }
}

export function SuccessScreen() {
  const navigation = useNavigation<any>();
  const { resetForNextSurvey } = useSurveyForm();
  const [todayCount, setTodayCount] = useState(0);
  const [status, setStatus] = useState<SyncStatus>(getSyncStatus());

  useEffect(() => {
    countToday().then(setTodayCount).catch(() => {});
    setStatus(getSyncStatus());
    return subscribeSyncStatus(setStatus);
  }, []);

  const startNext = () => {
    resetForNextSurvey();
    navigation.navigate("Consent");
  };

  const msg = syncMessage(status);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <View style={styles.badge}>
          <Text style={{ fontSize: 30, color: COLORS.success }}>✓</Text>
        </View>
        <Text style={styles.title}>பதிவு வெற்றிகரமாக சேமிக்கப்பட்டது</Text>
        <Text style={styles.count}>இன்று பதிவு செய்யப்பட்டவை: {todayCount}</Text>
        <Text style={[styles.syncMsg, { color: msg.color }]}>{msg.text}</Text>
        {status.outcome === "error" && status.error ? (
          <Text style={styles.errDetail}>{status.error}</Text>
        ) : null}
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
  count: { fontSize: 13, color: COLORS.inkSoft, marginBottom: 14 },
  syncMsg: { fontSize: 13, textAlign: "center", lineHeight: 20, marginBottom: 6 },
  errDetail: { fontSize: 11, color: COLORS.inkSoft, textAlign: "center", marginBottom: 6 },
  btn: { marginTop: 22, paddingHorizontal: 28, paddingVertical: 14, borderRadius: 14, backgroundColor: COLORS.ink },
  btnText: { color: COLORS.white, fontWeight: "700", fontSize: 15 },
  syncLink: { marginTop: 18 },
  syncLinkText: { color: COLORS.gold, fontSize: 13, fontWeight: "600" },
});
