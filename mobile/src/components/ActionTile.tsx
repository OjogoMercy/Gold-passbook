import { Pressable, StyleSheet, View } from "react-native";
import { ThemedText } from "../constants/ThemedText";
import { Card } from "./Card";
import { GOLD, layout } from "./layout";

type Props = {
  symbol: string;
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

export function ActionTile({ symbol, title, onPress, disabled }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.tile, (pressed || disabled) && styles.faded]}
    >
      <Card style={layout.centered}>
        <View style={[layout.circle, styles.ring]}>
          <ThemedText type="text2bold">{symbol}</ThemedText>
        </View>
        <ThemedText type="text4bold">{title}</ThemedText>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: { flex: 1 },
  faded: { opacity: 0.6 },
  ring: { borderWidth: 2, borderColor: GOLD.accent },
});
