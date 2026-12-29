import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { COLORS } from "@/constants/theme";
import { DISTRICTS } from "@/constants/districts";

export function DistrictPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>மாவட்டம் <Text style={{ color: COLORS.stamp }}>*</Text></Text>
      <View style={styles.pickerWrap}>
        <Picker selectedValue={value} onValueChange={onChange}>
          <Picker.Item label="தேர்வு செய்யவும்" value="" />
          {DISTRICTS.map((d) => (
            <Picker.Item key={d} label={d} value={d} />
          ))}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: 22 },
  label: { fontSize: 16, fontWeight: "600", color: COLORS.ink, marginBottom: 8 },
  pickerWrap: { borderWidth: 2, borderColor: COLORS.line, borderRadius: 12, backgroundColor: COLORS.white, overflow: "hidden" },
});
