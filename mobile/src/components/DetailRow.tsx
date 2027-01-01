import { View } from "react-native";
import { ThemedText } from "../constants/ThemedText";
import { layout } from "./layout";

export function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={layout.row}>
      <ThemedText type="text4gray">{label}</ThemedText>
      <ThemedText type="text4bold">{value}</ThemedText>
    </View>
  );
}
