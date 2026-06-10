import { LocationContext } from "@/contexts/LocationContext";
import { useContext } from "react";
import { View, Text, StyleSheet } from "react-native";

export default function CurrentlyScreen() {
  const { location } = useContext(LocationContext);

  return (
    <View style={styles.container}>
      <Text>Currently</Text>
      {location && (
        <Text>
          {location.coords.latitude.toFixed(5)},{" "}
          {location.coords.longitude.toFixed(5)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
