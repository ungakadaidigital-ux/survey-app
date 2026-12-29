import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { COLORS } from "@/constants/theme";

interface Props {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  numeric?: boolean;
  required?: boolean;
}

export function TextField({ label, value, onChange, placeholder, numeric, required }: Props) {
  return (
    <View style={styles.field}>
      {label ? (
        <Text style={styles.label}>
          {label}
          {required ? <Text style={{ color: COLORS.stamp }}> *</Text> : null}
        </Text>
      ) : null}
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        keyboardType={numeric ? "numeric" : "default"}
        style={styles.input}
        placeholderTextColor={COLORS.inkSoft}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: 22 },
  label: { fontSize: 16, fontWeight: "600", color: COLORS.ink, marginBottom: 8 },
  input: { borderWidth: 2, borderColor: COLORS.line, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: COLORS.ink, backgroundColor: COLORS.white },
});
