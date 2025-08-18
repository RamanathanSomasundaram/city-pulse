import React from "react";
import { View, StyleSheet } from "react-native";
import { useThemeCtx } from "../context/ThemeContext";
import AppText from "../components/AppText";
import { getCurrentUser } from "../services/firebaseAuth";

export default function ProfileScreen() {
  const { theme } = useThemeCtx();
  const u = getCurrentUser();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <AppText style={styles.title}>Profile</AppText>
      <AppText>Name: {u?.displayName || "-"}</AppText>
      <AppText>Email: {u?.email || "-"}</AppText>
      <AppText>UID: {u?.uid || "-"}</AppText>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  title: { fontSize: 22, fontWeight: "800", marginBottom: 8 }
});
