import { MaterialIcons } from "@expo/vector-icons";
import { RouteProp } from "@react-navigation/native";
import React from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import EventMapPreview from "../components/EventMapPreview";
import HorizontalImageGallery from "../components/HorizontalImageGallery";
import { getFormattedDateTime } from "../hooks/dateHelper";
import { useEventDetail } from "../hooks/useEventDetail";
import { RootStackParamList } from "../navigation/AppNavigator";
import eventDetailStyles from "../styles/eventDetailStyles";
import i18n from "../i18n";
import { useThemeCtx } from "../context/ThemeContext";

type EventDetailScreenRouteProp = RouteProp<RootStackParamList, "EventDetails">;

interface EventDetailScreenProps {
  route: EventDetailScreenRouteProp;
}

const EventDetailScreen: React.FC<EventDetailScreenProps> = ({ route }) => {
  const { eventId } = route.params;
  const { t, event, loading, handleFavoriteToggle, handleSelectSeat } =
    useEventDetail(eventId);

  const { theme } = useThemeCtx();

  if (!event || loading) {
    return (
      <View style={eventDetailStyles.loaderContainer}>
        <ActivityIndicator size="large" />
        <Text style={eventDetailStyles.loadingText}>
          {t("events.loading")}
        </Text>
      </View>
    );
  }

  const venue = event._embedded?.venues?.[0];

  return (
    <ScrollView style={[eventDetailStyles.container, { backgroundColor: theme.background, }]} showsVerticalScrollIndicator={false}>

      <View style={eventDetailStyles.headerRow}>
        <Text style={[eventDetailStyles.title, { color: theme.text, }]}>{event.name}</Text>
        <TouchableOpacity
          onPress={handleFavoriteToggle}
          accessibilityRole="button"
          accessible
        >
          <MaterialIcons
            name={event.isFavorite ? "favorite" : "favorite-border"}
            size={28}
            color={event.isFavorite ? theme.primary : "#aaa"}
          />
        </TouchableOpacity>
      </View>


      <HorizontalImageGallery images={event.images} />


      {event.dates?.start?.localDate && event.dates?.start?.localTime && (
        <Text style={[eventDetailStyles.dateTime, { color: theme.secondary, }]}>
          {getFormattedDateTime(
            event.dates.start.localDate,
            event.dates.start.localTime,
            t,
            i18n
          )}
        </Text>
      )}


      <Text style={[eventDetailStyles.description, { color: theme.secondary }]}>
        {event.description || t("events.noDescription")}
      </Text>


      {venue && (
        <View>
          <Text style={[eventDetailStyles.venueTitle, { color: theme.secondary, }]}>
            {t("events.venue")}: {venue.name}
          </Text>
          <Text style={[eventDetailStyles.venueAddress, { color: theme.secondary, }]}>
            {venue.address?.line1}, {venue.city?.name}
          </Text>
        </View>
      )}


      {venue?.location && (
        <EventMapPreview
          latitude={parseFloat(venue.location.latitude)}
          longitude={parseFloat(venue.location.longitude)}
          name={venue.name}
        />
      )}


      <TouchableOpacity
        onPress={handleSelectSeat}
        style={eventDetailStyles.selectSeatLink}
        accessibilityRole="link"
        accessible
      >
        <Text style={eventDetailStyles.selectSeatLinkText}>
          {t("events.selectSeat")}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default EventDetailScreen;
