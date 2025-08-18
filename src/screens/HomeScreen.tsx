import React, { useEffect } from "react";
import {
  ActivityIndicator,
  FlatList,
  I18nManager,
  Text,
  TextInput,
  View,
  StyleSheet
} from "react-native";
import EventCard from "../components/EventCard";
import { useHome } from "../hooks/useHome";
import { useThemeCtx } from "../context/ThemeContext";
import Button from "../components/Button";

const HomeScreen = () => {
  const {
    t,
    events,
    loading,
    error,
    keyword,
    setKeyword,
    city,
    setCity,
    handleSearch,
    handleEventPress,
    handleEndReached,
    onEndReachedCalledDuringMomentum,
  } = useHome();

  const { theme } = useThemeCtx();

  useEffect(() => {
    handleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyword, city]);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.row}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder={t("home.keyword")}
          value={keyword}
          onChangeText={setKeyword}
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder={t("home.city")}
          value={city}
          onChangeText={setCity}
        />
        <Button title={t("home.search")} onPress={handleSearch} />
      </View>

      {loading && events.length === 0 ? (
        <ActivityIndicator size="large" color={theme.primary} />
      ) : error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : (
        <FlatList
          data={events}
          renderItem={({ item }) => (
            <EventCard event={item} eventTapped={handleEventPress} />
          )}
          keyExtractor={(item) => item.id.toString()}
          onEndReached={() => {
            if (!onEndReachedCalledDuringMomentum.current) {
              handleEndReached();
              onEndReachedCalledDuringMomentum.current = true;
            }
          }}
          onEndReachedThreshold={0.5}
          onMomentumScrollBegin={() => {
            onEndReachedCalledDuringMomentum.current = false;
          }}
          ListFooterComponent={
            loading && events.length > 0 ? (
              <ActivityIndicator size="small" color={theme.primary} />
            ) : null
          }
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  input: {
    height: 44,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginHorizontal: 4,
    textAlign: I18nManager.isRTL ? "right" : "left",
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
    backgroundColor: "#fafafa",
  },
  errorText: {
    color: "red",
    textAlign: "center",
    marginTop: 16,
  },
  row: {
    flexDirection: I18nManager.isRTL ? "row-reverse" : "row",
    marginBottom: 12,
    alignItems: "center",
  },
});

export default HomeScreen;
