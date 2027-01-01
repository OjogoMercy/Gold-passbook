import { StyleSheet } from "react-native";
import { COLORS, SIZES, moderateScale, scale } from "../constants/THEME";

export const GOLD = {
  light: COLORS.promptInput,
  soft: COLORS.promptBackground,
  accent: COLORS.accent,
};

export const GAP = SIZES.base * 2;
export const RADIUS = moderateScale(16);

export const layout = StyleSheet.create({
  content: { padding: GAP, gap: GAP },
  centered: { alignItems: "center" },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: SIZES.base,
  },
  circle: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(28),
    backgroundColor: GOLD.soft,
    alignItems: "center",
    justifyContent: "center",
  },
});
