import { WeatherContext } from "@/contexts/WeatherContext";
import { useContext } from "react";
import { Text, StyleSheet } from "react-native";
import SwipeableScreen from "@/components/SwipeableScreen";

export default function TodayScreen() {
  const location = useContext(WeatherContext);

  return (
    <SwipeableScreen style={styles.container}>
      <Text>Today</Text>
      {location && <Text>{location}</Text>}
    </SwipeableScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
