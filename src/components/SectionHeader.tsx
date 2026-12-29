import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "@/constants/theme";

export function SectionHeader({ label, hint }: { label: string; hint?: string }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <View style={styles.line} />
        <Text style={styles.label}>{label}</Text>
        <View style={styles.line} />
      </View>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 20 },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  line: { flex: 1, height: 1, backgroundColor: COLORS.line },
  label: { fontSize: 12, color: COLORS.gold, fontWeight: "600", letterSpacing: 0.5 },
  hint: { textAlign: "center", fontSize: 12, color: COLORS.inkSoft, marginTop: 8 },
});
