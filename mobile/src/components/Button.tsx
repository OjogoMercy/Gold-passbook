import { ActivityIndicator, Pressable, StyleSheet } from "react-native";
import { COLORS, SIZES, scale } from "../constants/THEME";
import { ThemedText } from "../constants/ThemedText";

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  busy?: boolean;
  secondary?: boolean;
};

export function Button({ title, onPress, disabled, busy, secondary }: Props) {
  const inactive = disabled || busy;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondary,
        (pressed || inactive) && styles.faded,
      ]}
    >
      {busy ? (
        <ActivityIndicator color={secondary ? COLORS.primary : COLORS.white} />
      ) : (
        <ThemedText type={secondary ? "text4greenbold" : "text3boldwhite"}>
          {title}
        </ThemedText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: scale(52),
    borderRadius: scale(26),
    paddingHorizontal: SIZES.base * 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
  },
  secondary: { backgroundColor: COLORS.lightGreen2 },
  faded: { opacity: 0.6 },
});
