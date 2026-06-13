import React, { useContext, useMemo } from "react";
import { View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { WeatherContext } from "@/contexts/WeatherContext";
import { getIsNight } from "@/utils/isNight";
import { mapCodeToScene } from "@/utils/weatherScene";
import { SCENES } from "@/utils/weatherBackgroundConfig";

import SunLayer from "./layers/SunLayer";
import MoonLayer from "./layers/MoonLayer";
import CloudLayer from "./layers/CloudLayer";
import RainLayer from "./layers/RainLayer";
import SnowLayer from "./layers/SnowLayer";
import StarsLayer from "./layers/StarsLayer";

export default function WeatherBackground() {
  const { weather } = useContext(WeatherContext);

  const sceneKey = useMemo(() => {
    if (!weather) return "clear";
    const isNight = getIsNight(weather.current.time);
    return mapCodeToScene(weather.current.weather_code, isNight);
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

      {scene.sun && <SunLayer />}
      {scene.moon && <MoonLayer />}
      {!!scene.clouds && <CloudLayer count={scene.clouds} />}
      {!!scene.rain && <RainLayer drops={scene.rain} />}
      {!!scene.snow && <SnowLayer flakes={scene.snow} />}
      {scene.stars && <StarsLayer />}
    </View>
  );
}
