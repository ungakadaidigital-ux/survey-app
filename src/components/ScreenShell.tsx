import React from "react";
import { View, Text, ScrollView, Pressable, StyleSheet, SafeAreaView } from "react-native";
import { COLORS } from "@/constants/theme";
import { ProgressStamp } from "./ProgressStamp";

interface Props {
  title?: string;
  stepIndex?: number; // 0-based index among DATA_STEPS
  totalSteps?: number;
  enumeratorName?: string;
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  children: React.ReactNode;
}

export function ScreenShell({ title, stepIndex, totalSteps, enumeratorName, onBack, onNext, nextLabel = "தொடர்க", nextDisabled, children }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      {title && totalSteps !== undefined && stepIndex !== undefined ? (
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.enumerator}>{enumeratorName}</Text>
            <Text style={styles.stepCount}>{stepIndex + 1} / {totalSteps}</Text>
          </View>
          <Text style={styles.title}>{title}</Text>
          <ProgressStamp total={totalSteps} currentIndex={stepIndex} />
        </View>
      ) : null}

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>

      {(onBack || onNext) && (
        <View style={styles.footer}>
          {onBack ? (
            <Pressable onPress={onBack} style={styles.backBtn}>
              <Text style={styles.backBtnText}>‹ பின்</Text>
            </Pressable>
          ) : <View />}
          {onNext ? (
            <Pressable onPress={onNext} disabled={nextDisabled} style={[styles.nextBtn, nextDisabled && styles.nextBtnDisabled]}>
              <Text style={styles.nextBtnText}>{nextLabel} ›</Text>
            </Pressable>
          ) : null}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12, borderBottomWidth: 2, borderBottomColor: COLORS.line, backgroundColor: COLORS.paper },
  headerRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  enumerator: { fontSize: 12, color: COLORS.inkSoft },
  stepCount: { fontSize: 12, color: COLORS.gold, fontWeight: "700" },
  title: { fontSize: 19, fontWeight: "700", color: COLORS.ink, marginBottom: 10 },
  scroll: { padding: 20, paddingBottom: 40 },
  footer: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 14, borderTopWidth: 2, borderTopColor: COLORS.line, backgroundColor: COLORS.paper },
  backBtn: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12, backgroundColor: COLORS.paperEdge },
  backBtnText: { color: COLORS.ink, fontWeight: "600" },
  nextBtn: { paddingHorizontal: 22, paddingVertical: 12, borderRadius: 12, backgroundColor: COLORS.stamp },
  nextBtnDisabled: { opacity: 0.4 },
  nextBtnText: { color: COLORS.white, fontWeight: "700" },
});
