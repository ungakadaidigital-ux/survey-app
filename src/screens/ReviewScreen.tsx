import React, { useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Pressable, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import * as Device from "expo-device";
import { COLORS } from "@/constants/theme";
import { SectionHeader } from "@/components/SectionHeader";
import { useSurveyForm } from "@/state/SurveyFormContext";
import { insertSurvey } from "@/data/surveyRepository";
import { generateId } from "@/utils/uuid";
import { nowIso } from "@/utils/dateUtils";
import { syncNow } from "@/sync/SyncManager";
import { sanitizeForm } from "@/state/skipLogic";

export function ReviewScreen() {
  const navigation = useNavigation<any>();
  const { form, enumeratorName, consentGiven, futureContact, resetForNextSurvey } = useSurveyForm();
  const [saving, setSaving] = useState(false);

  const rows: [string, string][] = [
    ["மாவட்டம் / தொகுதி", `${form.district || "—"} / ${form.constituency || "—"}`],
    ["குடும்பத் தலைவர்", `${form.headName || "—"} (${form.gender || "—"}, ${form.age || "—"} வயது)`],
    ["குடும்ப அளவு", `மொத்தம் ${form.familySize || "—"} | குழந்தை ${form.childrenUnder18 || 0} | முதியோர் ${form.eldersOver60 || 0}`],
    ["வீட்டு உரிமை", form.ownership || "—"],
    ["மாதாந்திர வருமானம்", form.incomeBand || "—"],
    ["முக்கிய பிரச்சினைகள்", form.issues.join(", ") || "—"],
  ];

  const handleSubmit = async () => {
    setSaving(true);
    try {
      const id = generateId();
      const timestamp = nowIso();
      await insertSurvey({
        id,
        created_at: timestamp,
        updated_at: timestamp,
        enumerator_name: enumeratorName,
        device_id: Device.osBuildId ?? Device.modelId ?? "unknown-device",
        district: form.district,
        constituency: form.constituency,
        village: form.village,
        consent_given: consentGiven === "ஆம்" ? 1 : 0,
        future_contact_consent: futureContact === "ஆம்" ? 1 : 0,
        payload_json: JSON.stringify(sanitizeForm(form)),
        app_version: "1.0.0",
      });

      // Start the sync attempt first (its "syncing" status is set synchronously),
      // then open SuccessScreen, which shows the real result. Not awaited, so the
      // enumerator's flow is never blocked on the network.
      syncNow(true).catch(() => {});
      navigation.navigate("Success");
    } catch (e) {
      Alert.alert("சேமிப்பதில் சிக்கல்", "மீண்டும் முயற்சிக்கவும்.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <SectionHeader label="இறுதிப் பார்வை" hint="சரி பார்த்துவிட்டு சமர்ப்பிக்கவும்" />
        <View style={styles.table}>
          {rows.map(([k, v], i) => (
            <View key={k} style={[styles.row, { backgroundColor: i % 2 ? COLORS.white : COLORS.paperEdge }]}>
              <Text style={styles.rowKey}>{k}</Text>
              <Text style={styles.rowVal}>{v}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>‹ பின்</Text>
        </Pressable>
        <Pressable onPress={handleSubmit} disabled={saving} style={styles.submitBtn}>
          <Text style={styles.submitBtnText}>{saving ? "சேமிக்கிறது..." : "சமர்ப்பி"}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  scroll: { padding: 20 },
  table: { borderWidth: 2, borderColor: COLORS.line, borderRadius: 16, overflow: "hidden" },
  row: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 12 },
  rowKey: { fontSize: 13, color: COLORS.inkSoft, flex: 1 },
  rowVal: { fontSize: 13, color: COLORS.ink, fontWeight: "600", flex: 1, textAlign: "right" },
  footer: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 14, borderTopWidth: 2, borderTopColor: COLORS.line },
  backBtn: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12, backgroundColor: COLORS.paperEdge },
  backBtnText: { color: COLORS.ink, fontWeight: "600" },
  submitBtn: { paddingHorizontal: 28, paddingVertical: 14, borderRadius: 14, backgroundColor: COLORS.success },
  submitBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 },
});
