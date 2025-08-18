import React, { useEffect, useState } from "react";
import { View, Switch, StyleSheet, Alert } from "react-native";
import { signOut } from "firebase/auth";
import * as LocalAuthentication from "expo-local-authentication";
import { useThemeCtx } from "../context/ThemeContext";
import AppText from "../components/AppText";
import Button from "../components/Button";
import { getPrefs, setPrefs } from "../store/storage";
import { auth } from "../services/firebaseAuth";

export default function SettingsScreen({ navigation }: any) {
  const { theme, isDark, setIsDark } = useThemeCtx();
  const [bio, setBio] = useState(false);

  useEffect(() => {
    (async () => {
      const p = await getPrefs();
      setBio(!!p.biometrics);
    })();
  }, []);

  const onTheme = async (v: boolean) => { setIsDark(v); await setPrefs({ theme: v ? "dark" : "light" }); };
  const onBio = async (v: boolean) => {
    const avail = await LocalAuthentication.hasHardwareAsync();
    if (!avail) { Alert.alert("Not supported"); return; }
    setBio(v); await setPrefs({ biometrics: v });
  };

  const onLogout = async () => { await signOut(auth); navigation.reset({ index: 0, routes: [{ name: "Login" }] }); };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Row label="Dark Mode" value={isDark} onValueChange={onTheme} />
      <Row label="Biometric Login" value={bio} onValueChange={onBio} />
      <Button title="Logout" onPress={onLogout} style={{ marginTop: 24 }} />
    </View>
  );
}

function Row({ label, value, onValueChange }:
  { label: string; value: boolean; onValueChange: (v: boolean) => void; }) {
  const { theme } = useThemeCtx();
  return (
    <View style={[styles.row, { borderColor: theme.card }]}>
      <AppText style={{ fontSize: 16 }}>{label}</AppText>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  row: { padding: 14, borderRadius: 12, borderWidth: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }
});
