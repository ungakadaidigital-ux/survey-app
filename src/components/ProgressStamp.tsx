import React from "react";
import { View, StyleSheet } from "react-native";
import { COLORS } from "@/constants/theme";

export function ProgressStamp({ total, currentIndex }: { total: number; currentIndex: number }) {
  return (
    <View style={styles.row}>
      {Array.from({ length: total }).map((_, i) => (
        <View key={i} style={[styles.dot, i <= currentIndex ? styles.dotActive : styles.dotInactive]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 6 },
  dot: { flex: 1, height: 6, borderRadius: 3 },
  dotActive: { backgroundColor: COLORS.stamp },
  dotInactive: { backgroundColor: COLORS.line },
});
