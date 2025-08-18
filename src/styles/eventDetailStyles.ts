import { I18nManager, StyleSheet } from "react-native";

const isRTL = I18nManager.isRTL;

const eventDetailStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    flex: 1,
    textAlign: isRTL ? "right" : "left",
    writingDirection: isRTL ? "rtl" : "ltr",
  },
  description: {
    fontSize: 16,
    marginVertical: 16,
    textAlign: isRTL ? "right" : "left",
    writingDirection: isRTL ? "rtl" : "ltr",
    color: "#333",
  },
  loadingText: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 20,
  },
  venueTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 16,
    textAlign: isRTL ? "right" : "left",
    writingDirection: isRTL ? "rtl" : "ltr",
  },
  venueAddress: {
    fontSize: 16,
    marginBottom: 4,
    textAlign: isRTL ? "right" : "left",
    writingDirection: isRTL ? "rtl" : "ltr",
    color: "#555",
  },
  dateTime: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
    marginTop: 8,
    textAlign: "center",
    writingDirection: isRTL ? "rtl" : "ltr",
  },
  selectSeatLink: {
    marginTop: 32,
    alignItems: "center",
  },
  selectSeatLinkText: {
    color: "#FF0054",
    fontWeight: "bold",
    fontSize: 16,
    textDecorationLine: "underline",
    textAlign: "center",
  },
});

export default eventDetailStyles;
