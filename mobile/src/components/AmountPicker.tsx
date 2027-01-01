import {
  Keyboard,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { COLORS, FONTS, SIZES, scale } from "../constants/THEME";
import { ThemedText } from "../constants/ThemedText";
import { formatRupees } from "../lib/format";
import { Card } from "./Card";
import { GOLD, layout } from "./layout";

const QUICK_AMOUNTS = ["250", "500", "1000", "5000"];

type Props = {
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
};

export function AmountPicker({ value, onChange, disabled }: Props) {
  return (
    <>
      <ThemedText type="text4gray">Amount in rupees</ThemedText>
      <Card style={styles.field}>
        <TextInput
          accessibilityLabel="Amount in rupees"
          style={styles.input}
          value={value}
          onChangeText={onChange}
          editable={!disabled}
          keyboardType="decimal-pad"
          placeholder="0"
          placeholderTextColor={COLORS.gray2}
          maxLength={10}
        />
      </Card>
      <View style={[layout.row, styles.chips]}>
        {QUICK_AMOUNTS.map((amount) => (
          <Pressable
            key={amount}
            accessibilityRole="button"
            disabled={disabled}
            onPress={() => {
              Keyboard.dismiss();
              onChange(amount);
            }}
            style={[styles.chip, value === amount && styles.selected]}
          >
            <ThemedText type="text4bold">
              {formatRupees(`${amount}00`)}
            </ThemedText>
          </Pressable>
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  field: { borderColor: GOLD.accent },
  input: { ...FONTS.h1bold, color: COLORS.primary, padding: 0 },
  chips: { justifyContent: "flex-start" },
  chip: {
    minHeight: scale(44),
    justifyContent: "center",
    paddingHorizontal: SIZES.base * 2,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.gray2,
    backgroundColor: COLORS.white,
  },
  selected: { backgroundColor: GOLD.light, borderColor: GOLD.accent },
});
