import React from "react";
import { ChoiceGroup } from "./ChoiceGroup";

export function YesNoToggle({ label, value, onChange, required }: { label: string; value: string; onChange: (v: string) => void; required?: boolean }) {
  return <ChoiceGroup label={label} options={["ஆம்", "இல்லை"]} value={value} onChange={onChange} required={required} />;
}
