import { WeatherContext } from "@/contexts/WeatherContext";
import { useContext } from "react";
import { View, Text, StyleSheet } from "react-native";

export default function CurrentlyScreen() {
  const location = useContext(WeatherContext);

  return (
    <View style={styles.container}>
      <Text>Currently</Text>
      {location && <Text>{location}</Text>}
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
