import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { COLORS } from "@/constants/theme";

// NOTE: this is a UI stub. Wire an actual speech-to-text SDK here
// (e.g. @react-native-voice/voice, or a server-side STT call once online) —
// mirrors the "mic button" UX from the browser prototype, but real dictation
// needs a native module decision the team should make explicitly.
export function VoiceTextField({ label, value, onChange, placeholder }: { label?: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  const [listening, setListening] = useState(false);

  const handleMicPress = () => {
    setListening(true);
    // TODO: replace with real STT integration
    setTimeout(() => setListening(false), 800);
  };

  return (
    <View style={styles.field}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View>
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          multiline
          numberOfLines={2}
          style={styles.input}
          placeholderTextColor={COLORS.inkSoft}
        />
        <Pressable onPress={handleMicPress} style={[styles.micBtn, listening && styles.micBtnActive]}>
          <Text style={{ color: listening ? COLORS.white : COLORS.inkSoft }}>🎤</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: 22 },
  label: { fontSize: 16, fontWeight: "600", color: COLORS.ink, marginBottom: 8 },
  input: { borderWidth: 2, borderColor: COLORS.line, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, paddingRight: 48, fontSize: 15, color: COLORS.ink, backgroundColor: COLORS.white, textAlignVertical: "top" },
  micBtn: { position: "absolute", right: 8, top: 8, padding: 8, borderRadius: 8, backgroundColor: COLORS.paperEdge },
  micBtnActive: { backgroundColor: COLORS.stamp },
});
