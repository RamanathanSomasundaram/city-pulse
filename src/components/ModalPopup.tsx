import React from "react";
import { Modal, View, StyleSheet } from "react-native";
import AppText from "./AppText";
import Button from "./Button";
import { useThemeCtx } from "../context/ThemeContext";

type Props = { visible: boolean; title: string; message: string; onClose: () => void; };

export default function ModalPopup({ visible, title, message, onClose }: Props) {
  const { theme } = useThemeCtx();
  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={styles.overlay}>
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <AppText style={styles.title}>{title}</AppText>
          <AppText>{message}</AppText>
          <Button title="OK" onPress={onClose} style={{ marginTop: 12 }} />
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  card: { width: "82%", borderRadius: 16, padding: 18 },
  title: { fontSize: 18, fontWeight: "800", marginBottom: 8 }
});
