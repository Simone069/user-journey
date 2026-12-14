import { useEffect } from "react";
import { AccessibilityInfo, Platform, StyleSheet, Text, TextInput, View } from "react-native";
import type { TextInputProps } from "react-native";
import { abstand, farben } from "@/theme";

type Props = TextInputProps & { label: string; fehler?: string };

export function Feld({ label, fehler, ...rest }: Props) {
  // iOS kennt keine Live Region: Fehler werden dort aktiv angesagt (Android/Web: accessibilityLiveRegion).
  useEffect(() => {
    if (fehler && Platform.OS === "ios") AccessibilityInfo.announceForAccessibility(fehler);
  }, [fehler]);

  return (
    <View style={styles.gruppe}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.eingabe}
        placeholderTextColor={farben.textSekundaer}
        accessibilityLabel={label}
        {...rest}
      />
      {fehler ? (
        <Text style={styles.fehler} accessibilityRole="alert" accessibilityLiveRegion="polite">
          {fehler}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  gruppe: { gap: abstand.s },
  label: { fontSize: 14, color: farben.text },
  eingabe: {
    borderWidth: 1,
    borderColor: farben.rahmen,
    padding: 12,
    minHeight: 48,
    color: farben.text,
  },
  fehler: { color: farben.fehler, fontSize: 14 },
});
