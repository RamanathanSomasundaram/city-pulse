import React from "react";
import { StyleSheet, View, Text } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

interface EventMapPreviewProps {
  latitude?: number;
  longitude?: number;
  name: string;
}

const EventMapPreview: React.FC<EventMapPreviewProps> = ({
  latitude,
  longitude,
  name,
}) => {

  const hasValidCoordinates =
    typeof latitude === "number" &&
    typeof longitude === "number" &&
    !isNaN(latitude) &&
    !isNaN(longitude);

  if (!hasValidCoordinates) {
    return (
      <View style={[styles.container, styles.noMap]}>
        <Text style={styles.text}>Location not available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE} // Use Google Maps
        style={styles.map}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.01, // closer zoom
          longitudeDelta: 0.01,
        }}
      >
        <Marker coordinate={{ latitude, longitude }} title={name} />
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 200,
    width: "100%",
    borderRadius: 8,
    overflow: "hidden",
    marginVertical: 16,
    backgroundColor: "#e0e0e0",
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  noMap: {
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#333",
  },
});

export default EventMapPreview;
