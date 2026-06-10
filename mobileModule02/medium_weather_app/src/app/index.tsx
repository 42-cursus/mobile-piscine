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
          {location.coords.latitude}, {location.coords.longitude}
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
