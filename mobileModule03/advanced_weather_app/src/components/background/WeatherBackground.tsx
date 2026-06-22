import React, { useContext, useMemo } from "react";
import { View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { WeatherContext } from "@/contexts/WeatherContext";
import { mapCodeToScene, SCENES } from "@/utils/scenes";
import { WindConfig } from "@/constants/theme";

import SunLayer from "./layers/SunLayer";
import MoonLayer from "./layers/MoonLayer";
import CloudLayer from "./layers/CloudLayer";
import RainLayer from "./layers/RainLayer";
import SnowLayer from "./layers/SnowLayer";
import StarsLayer from "./layers/StarsLayer";

export default function WeatherBackground({ active = true }: { active?: boolean }) {
  const { weather } = useContext(WeatherContext);

  const sceneKey = useMemo(() => {
    if (!weather) return "clear";

    const isNight = !weather.current.is_day;
    return mapCodeToScene(weather.current.weather_code, isNight);
  }, [weather]);

  const windSpeed = useMemo(() => {
    if (!weather) return WindConfig.calm;

    const speed = weather.current.wind_speed_10m;

    if (speed > WindConfig.stormyThreshold) return WindConfig.stormy;
    if (speed > WindConfig.strongThreshold) return WindConfig.strong;
    if (speed > WindConfig.breezyThreshold) return WindConfig.breezy;

    return WindConfig.calm;
  }, [weather]);

  const windDirection = useMemo(() => {
    if (!weather) return 0;
    return weather.current.wind_direction_10m;
  }, [weather]);

  const scene = SCENES[sceneKey];

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={scene.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {active && scene.sun && <SunLayer />}
      {active && scene.moon && <MoonLayer />}
      {active && !!scene.clouds && (
        <CloudLayer
          count={scene.clouds}
          windSpeed={windSpeed}
          windDirection={windDirection}
        />
      )}
      {active && !!scene.rain && (
        <RainLayer drops={scene.rain} windSpeed={windSpeed} />
      )}
      {active && !!scene.snow && (
        <SnowLayer flakes={scene.snow} windSpeed={windSpeed} />
      )}
      {active && scene.stars && <StarsLayer />}
    </View>
  );
}
