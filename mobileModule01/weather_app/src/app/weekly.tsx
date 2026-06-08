import { WeatherContext } from "@/contexts/WeatherContext";
import { useContext } from "react";
import { Text, View, StyleSheet } from "react-native";

export default function WeeklyScreen() {
  const location = useContext(WeatherContext);

  return (
    <View style={styles.container}>
      <Text>Weekly</Text>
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
