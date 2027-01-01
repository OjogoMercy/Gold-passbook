import { StyleSheet } from "react-native";
import { COLORS } from "../constants/THEME";
import { ThemedText } from "../constants/ThemedText";
import { Card } from "./Card";

export function Notice({ message }: { message: string }) {
  return (
    <Card style={styles.notice} accessibilityLiveRegion="polite">
      <ThemedText type="text4" style={styles.message}>
        {message}
      </ThemedText>
    </Card>
  );
}

const styles = StyleSheet.create({
  notice: { borderColor: COLORS.alert },
  message: { color: COLORS.alert },
});
