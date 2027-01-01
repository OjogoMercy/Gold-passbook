import { Dimensions, PixelRatio, TextStyle } from "react-native";

const { width, height } = Dimensions.get("window");

const BASE_WIDTH = 375;
const ratio = Math.min(Math.min(width, height) / BASE_WIDTH, 1.3);

export const scale = (size: number) =>
  PixelRatio.roundToNearestPixel(size * ratio);

export const moderateScale = (size: number, factor = 0.5) =>
  PixelRatio.roundToNearestPixel(size + (size * ratio - size) * factor);

export const COLORS = {
  primary: "#0F2F2E",
  lightGreen2: "#0f2f2e" + "10",
  alert: "#D32F2F",
  black: "rgba(0, 0, 0, 1)",
  white: "rgba(255, 255, 255, 1)",
  gray: "#747674",
  gray2: "#ccc",
  gray4: "rgba(33, 33, 33, 0.08)",
  accent: "#FFA726",
  promptInput: "#FFE8B2",
  promptBackground: "#FFF6E0",
  background: "#F8FAFA",
};

export const SIZES = {
  base: scale(8),
  h1: moderateScale(30),
  h2: moderateScale(23),
  h3: moderateScale(18),
  h4: moderateScale(14),
  h5: moderateScale(12),
};

const text = (
  fontSize: number,
  multiplier: number,
  fontWeight?: TextStyle["fontWeight"],
): TextStyle => ({
  fontSize,
  lineHeight: Math.round(fontSize * multiplier),
  fontWeight,
});

export const FONTS = {
  h1bold: text(SIZES.h1, 1.35, "800"),
  h2bold: text(SIZES.h2, 1.35, "800"),
  h3: text(SIZES.h3, 1.35),
  h3bold: text(SIZES.h3, 1.35, "800"),
  h4: text(SIZES.h4, 1.4),
  h4bold: text(SIZES.h4, 1.4, "800"),
  h5: text(SIZES.h5, 1.4),
  h5bold: text(SIZES.h5, 1.4, "800"),
};
