import React, { useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, Pressable, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "@/constants/theme";
import { syncCounts } from "@/data/surveyRepository";
import { syncNow, getSyncStatus, subscribeSyncStatus, SyncStatus } from "@/sync/SyncManager";

export function SyncStatusScreen() {
  const navigation = useNavigation<any>();
  const [counts, setCounts] = useState({ pending: 0, synced: 0, failed: 0 });
  const [status, setStatus] = useState<SyncStatus>(getSyncStatus());
  const [syncing, setSyncing] = useState(false);

  const refresh = useCallback(async () => {
    const c = await syncCounts();
    setCounts(c);
  }, []);

  useEffect(() => {
    refresh();
    return subscribeSyncStatus((s) => {
      setStatus(s);
      refresh();
    });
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

      <Text style={[styles.result, { color: resultColor(status) }]}>{resultText(status)}</Text>
      {status.outcome === "error" && status.error ? <Text style={styles.errDetail}>{status.error}</Text> : null}

      <Text style={styles.hint}>
        இணையம் கிடைக்கும்போதும், ஆப் திறக்கும்போதும், பதிவைச் சமர்ப்பித்த உடனும் sync முயற்சிக்கப்படும். "இப்போது Sync செய்" பொத்தானை எப்போது வேண்டுமானாலும் தட்டலாம்.
      </Text>
    </SafeAreaView>
  );
}

function resultText(s: SyncStatus): string {
  switch (s.outcome) {
    case "syncing": return "Sync நடைபெறுகிறது…";
    case "ok": return s.failed > 0 ? `${s.synced} பதிவேற்றப்பட்டன, ${s.failed} ஏற்கப்படவில்லை` : `${s.synced} பதிவுகள் பதிவேற்றப்பட்டன`;
    case "offline": return "இணையம் இல்லை — இணையம் கிடைத்ததும் sync ஆகும்";
    case "error": return "சர்வருடன் இணைக்க முடியவில்லை";
    case "waiting": return "சிறிது நேரத்தில் மீண்டும் முயற்சிக்கப்படும்";
    default: return "பதிவேற்ற வேண்டியவை இல்லை";
  }
}

function resultColor(s: SyncStatus): string {
  if (s.outcome === "error" || (s.outcome === "ok" && s.failed > 0)) return COLORS.stamp;
  if (s.outcome === "ok") return COLORS.success;
  if (s.outcome === "offline" || s.outcome === "waiting") return COLORS.gold;
  return COLORS.inkSoft;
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
  result: { fontSize: 13, fontWeight: "600", marginBottom: 6 },
  errDetail: { fontSize: 11, color: COLORS.inkSoft, marginBottom: 10 },
  hint: { fontSize: 12, color: COLORS.inkSoft, lineHeight: 18 },
});
