import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";
import { getFormattedDateTime } from "../hooks/dateHelper";
import { toggleFavorite } from "../redux/slices/eventSlice";
import { AppDispatch } from "../redux/store";
import HorizontalImageGallery from "./HorizontalImageGallery";
import { useThemeCtx } from "../context/ThemeContext";

type Props = {
  event: any;
  eventTapped: (id: string) => void;
};

const EventCard: React.FC<Props> = ({ event, eventTapped }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { t, i18n } = useTranslation();
  const { theme } = useThemeCtx();

  const handleFavoriteToggle = () => {
    dispatch(toggleFavorite(event.id));
  };

  return (
    <View style={[styles.card, { backgroundColor: theme.card }]}>
      <HorizontalImageGallery images={event.images} />

      <Text style={[styles.title, { color: theme.text }]}>{event.name}</Text>

      {event.dates?.start?.localDate && event.dates?.start?.localTime && (
        <Text style={[styles.date, { color: theme.textSecondary }]}>
          {getFormattedDateTime(
            event.dates.start.localDate,
            event.dates.start.localTime,
            t,
            i18n
          )}
        </Text>
      )}

      <View style={styles.actionsRow}>

        <TouchableOpacity
          onPress={() => eventTapped(event.id)}
          style={[styles.detailsButton, { backgroundColor: theme.primary }]}
        >
          <Text style={styles.detailsText}>{t("eventCard.viewDetails")}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleFavoriteToggle}
          style={styles.favButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <MaterialIcons
            name={event.isFavorite ? "favorite" : "favorite-border"}
            size={24}
            color={event.isFavorite ? theme.primary : theme.textSecondary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    marginHorizontal: 8,
    marginVertical: 10,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginVertical: 6,
  },
  date: {
    fontSize: 14,
    marginBottom: 8,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  detailsButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 10,
  },
  detailsText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "500",
  },
  favButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#f5f5f5",
  },
});

export default EventCard;
