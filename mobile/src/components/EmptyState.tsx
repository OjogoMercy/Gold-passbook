import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { StyleSheet, View } from "react-native";
import { COLORS, scale } from "../constants/THEME";
import { ThemedText } from "../constants/ThemedText";
import { Button } from "./Button";
import { GOLD, layout } from "./layout";

type Props = {
  icon: ComponentProps<typeof Ionicons>["name"];
  title: string;
  message: string;
  actionTitle: string;
  onAction: () => void;
};

export function EmptyState({
  icon,
  title,
  message,
  actionTitle,
  onAction,
}: Props) {
  return (
    <View style={[layout.content, styles.container]}>
      <View style={[layout.circle, styles.circle]}>
        <Ionicons name={icon} size={scale(30)} color={COLORS.primary} />
      </View>
      <ThemedText type="text2bold" style={styles.text}>
        {title}
      </ThemedText>
      <ThemedText type="text4gray" style={styles.text}>
        {message}
      </ThemedText>
      <Button title={actionTitle} onPress={onAction} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center" },
  circle: {
    alignSelf: "center",
    borderWidth: 2,
    borderColor: GOLD.accent,
    transform: [{ scale: 1.25 }],
    marginBottom: 12,
  },
  text: { textAlign: "center" },
});
