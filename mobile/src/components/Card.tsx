import { StyleSheet, View, type ViewProps } from "react-native";
import { COLORS, SIZES } from "../constants/THEME";
import { GAP, RADIUS } from "./layout";

export function Card({ style, ...rest }: ViewProps) {
  return <View style={[styles.card, style]} {...rest} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS,
    borderWidth: 1,
    borderColor: COLORS.gray4,
    padding: GAP,
    gap: SIZES.base,
  },
});
