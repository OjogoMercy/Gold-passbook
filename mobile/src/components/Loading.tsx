import { ActivityIndicator } from "react-native";
import { COLORS } from "../constants/THEME";

export function Loading() {
  return (
    <ActivityIndicator style={{ flex: 1 }} size="large" color={COLORS.primary} />
  );
}
