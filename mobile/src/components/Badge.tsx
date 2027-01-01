import { StyleSheet, View } from "react-native";
import { SIZES } from "../constants/THEME";
import { ThemedText } from "../constants/ThemedText";
import { GOLD } from "./layout";

export function Badge({ label }: { label: string }) {
  return (
    <View style={styles.badge}>
      <ThemedText type="text5bold">{label}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    backgroundColor: GOLD.light,
    borderRadius: 999,
    paddingHorizontal: SIZES.base,
    paddingVertical: 2,
  },
});
