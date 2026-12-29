import React, { useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, Pressable, ActivityIndicator, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "@/constants/theme";
import { syncCounts, listPending } from "@/data/surveyRepository";
import { syncNow } from "@/sync/SyncManager";
import { StoredSurvey } from "@/types/survey.types";

export function SyncStatusScreen() {
  const navigation = useNavigation<any>();
  const [counts, setCounts] = useState({ pending: 0, synced: 0, failed: 0 });
  const [failedList, setFailedList] = useState<StoredSurvey[]>([]);
  const [syncing, setSyncing] = useState(false);

  const refresh = useCallback(async () => {
    const c = await syncCounts();
    setCounts(c);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleSyncNow = async () => {
    setSyncing(true);
    try {
      await syncNow(true);
    } finally {
      setSyncing(false);
      refresh();
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.back}>‹ பின்</Text>
        </Pressable>
        <Text style={styles.title}>Sync நிலை</Text>
      </View>

      <View style={styles.statsRow}>
        <Stat label="காத்திருப்பு" value={counts.pending} color={COLORS.gold} />
        <Stat label="Sync ஆனது" value={counts.synced} color={COLORS.success} />
        <Stat label="தோல்வி" value={counts.failed} color={COLORS.stamp} />
      </View>

      <Pressable onPress={handleSyncNow} disabled={syncing} style={styles.syncBtn}>
        {syncing ? <ActivityIndicator color={COLORS.white} /> : <Text style={styles.syncBtnText}>இப்போது Sync செய்</Text>}
      </Pressable>

      <Text style={styles.hint}>
        Network கிடைக்கும்போது தானாகவே sync ஆகும். "இப்போது Sync செய்" பொத்தானை எப்போது வேண்டுமானாலும் தட்டலாம்.
      </Text>
    </SafeAreaView>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.paper, padding: 20 },
  header: { flexDirection: "row", alignItems: "center", gap: 16, marginBottom: 24 },
  back: { fontSize: 15, color: COLORS.ink, fontWeight: "600" },
  title: { fontSize: 19, fontWeight: "700", color: COLORS.ink },
  statsRow: { flexDirection: "row", gap: 10, marginBottom: 24 },
  statCard: { flex: 1, backgroundColor: COLORS.white, borderWidth: 2, borderColor: COLORS.line, borderRadius: 14, paddingVertical: 16, alignItems: "center" },
  statValue: { fontSize: 24, fontWeight: "800" },
  statLabel: { fontSize: 12, color: COLORS.inkSoft, marginTop: 4 },
  syncBtn: { backgroundColor: COLORS.stamp, borderRadius: 14, paddingVertical: 14, alignItems: "center", marginBottom: 16 },
  syncBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 15 },
  hint: { fontSize: 12, color: COLORS.inkSoft, lineHeight: 18 },
});
