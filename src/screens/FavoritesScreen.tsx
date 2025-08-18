import React, { useEffect } from "react";
import { FlatList, View } from "react-native";
import { useSelector } from "react-redux";

import EventCard from "../components/EventCard";
import AppText from "../components/AppText";
import { useThemeCtx } from "../context/ThemeContext";
import { RootState } from "../redux/store";

type Props = {
  navigation: any;
};

export default function FavoritesScreen({ navigation }: Props) {
  const { theme } = useThemeCtx();
  const events = useSelector((state: RootState) =>
    state.events.events.filter((e) => e.isFavorite)
  );

  useEffect(() => {
    // If you want to refresh data when navigating back
    const unsub = navigation.addListener("focus", () => { });
    return unsub;
  }, [navigation]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <FlatList
        data={events}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            eventTapped={(eventId) => {
              navigation.navigate("EventDetails", { eventId });
            }}
          />
        )}
        ListEmptyComponent={
          <AppText
            style={{
              opacity: 0.7,
              textAlign: "center",
              marginTop: 40,
              color: theme.text,
            }}
          >
            No favourites yet.
          </AppText>
        }
      />
    </View>
  );
}
