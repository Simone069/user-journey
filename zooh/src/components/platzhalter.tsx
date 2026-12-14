import { StyleSheet, Text, View } from "react-native";
import { abstand, farben } from "@/theme";

type Props = {
  label: string;
  hoehe?: number;
  // Alternativtext für Screenreader (informatives Bild). Ohne Angabe wird label vorgelesen.
  beschreibung?: string;
  // Dekorative Bilder werden für Screenreader ausgeblendet.
  dekorativ?: boolean;
};

export function Platzhalter({ label, hoehe = 120, beschreibung, dekorativ = false }: Props) {
  const a11y = dekorativ
    ? ({
        accessible: false,
        importantForAccessibility: "no-hide-descendants",
        accessibilityElementsHidden: true,
      } as const)
    : ({
        accessible: true,
        accessibilityRole: "image",
        accessibilityLabel: beschreibung ?? label,
      } as const);

  return (
    <View style={[styles.box, { minHeight: hoehe }]} {...a11y}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: farben.flaeche,
    borderWidth: 1,
    borderColor: farben.rahmen,
    borderStyle: "dashed",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    padding: abstand.m,
  },
  label: { color: farben.textSekundaer },
});
