import React from "react";
import { Text, TextProps, StyleProp, TextStyle } from "react-native";
import { useThemeCtx } from "../context/ThemeContext";

interface AppTextProps extends TextProps {
  style?: StyleProp<TextStyle>;
}

export default function AppText({ style, ...props }: AppTextProps) {
  const { theme } = useThemeCtx();
  return <Text {...props} style={[{ color: theme.text, fontSize: 16 }, style]} />;
}
