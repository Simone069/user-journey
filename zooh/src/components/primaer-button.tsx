import { Pressable, StyleSheet, Text } from "react-native";
import { abstand, farben } from "@/theme";

type Props = {
  titel: string;
  onPress: () => void;
  deaktiviert?: boolean;
  hinweis?: string;
};

export function PrimaerButton(props: Props) {
  const { titel, onPress, deaktiviert = false, hinweis } = props;
  return (
    <Pressable
      onPress={onPress}
      disabled={deaktiviert}
      accessibilityRole="button"
      accessibilityLabel={titel}
      accessibilityHint={hinweis}
      accessibilityState={{ disabled: deaktiviert }}
      style={[styles.button, deaktiviert ? styles.aus : null]}
    >
      <Text style={styles.text}>{titel}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: farben.primaer, padding: abstand.m, minHeight: 48, justifyContent: "center" },
  aus: { backgroundColor: farben.rahmen },
  text: { color: farben.primaerText, fontSize: 16, textAlign: "center" },
});
