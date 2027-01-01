import { StyleSheet, Text, type TextProps, type TextStyle } from "react-native";
import { COLORS, FONTS } from "./THEME";

const variants = {
  text1bold: { ...FONTS.h1bold, color: COLORS.black },
  text2bold: { ...FONTS.h2bold, color: COLORS.black },
  text2boldwhite: { ...FONTS.h2bold, color: COLORS.white, fontWeight: "bold" },
  text3: { ...FONTS.h3, color: COLORS.black },
  text3bold: { ...FONTS.h3bold, color: COLORS.black, fontWeight: "600" },
  text3boldwhite: { ...FONTS.h3bold, color: COLORS.white, fontWeight: "bold" },
  text4: { ...FONTS.h4, color: COLORS.black },
  text4bold: { ...FONTS.h4bold, color: COLORS.black, fontWeight: "600" },
  text4gray: { ...FONTS.h4, color: COLORS.gray },
  text4white: { ...FONTS.h4, color: COLORS.white },
  text4greenbold: {
    ...FONTS.h4bold,
    color: COLORS.primary,
    fontWeight: "bold",
  },
  text5: { ...FONTS.h5, color: COLORS.black },
  text5bold: { ...FONTS.h5bold, color: COLORS.black, fontWeight: "bold" },
} satisfies Record<string, TextStyle>;

const styles = StyleSheet.create(variants);

type Props = TextProps & { type?: keyof typeof variants };

export function ThemedText({ style, type = "text3", ...rest }: Props) {
  return (
    <Text
      maxFontSizeMultiplier={1.2}
      style={[styles[type], style]}
      {...rest}
    />
  );
}
