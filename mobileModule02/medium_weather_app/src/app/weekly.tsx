import { LocationContext } from "@/contexts/LocationContext";
import { useContext } from "react";
import { Text, View, StyleSheet } from "react-native";

export default function WeeklyScreen() {
  const { location } = useContext(LocationContext);

  return (
    <View style={styles.container}>
      <Text>Weekly</Text>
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
