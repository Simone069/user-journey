import { useEffect, useRef } from "react";
import { AccessibilityInfo, Platform, Text } from "react-native";
import type { TextProps } from "react-native";

type Props = TextProps & {
  children: string;
  // true: Text wird auch beim ersten Anzeigen angesagt (z. B. Meldung nach einem Tipp).
  // false: nur Änderungen werden angesagt (z. B. Total).
  beimErscheinen?: boolean;
};

// Text, dessen Änderungen der Screenreader ankündigt:
// Android/Web über accessibilityLiveRegion, iOS über announceForAccessibility.
export function LiveText({ children, beimErscheinen = false, ...rest }: Props) {
  const erster = useRef(true);
  useEffect(() => {
    const ueberspringen = erster.current && !beimErscheinen;
    erster.current = false;
    if (Platform.OS === "ios" && !ueberspringen) {
      AccessibilityInfo.announceForAccessibility(children);
    }
  }, [children, beimErscheinen]);

  return (
    <Text accessibilityLiveRegion="polite" {...rest}>
      {children}
    </Text>
  );
}
