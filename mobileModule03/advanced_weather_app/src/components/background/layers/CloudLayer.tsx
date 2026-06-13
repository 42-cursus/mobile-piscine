import React, { useEffect, useMemo } from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import Svg, { Circle, G } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  cancelAnimation,
  Easing,
} from "react-native-reanimated";
import { WindConfig } from "@/constants/theme";

const AnimatedG = Animated.createAnimatedComponent(G);

const CLOUD_VISUAL_WIDTH = 64;

type CloudProps = {
  x: number;
  y: number;
  scale: number;
  duration: number;
  delay: number;
  width: number;
  direction: number;
  windSpeed: number;
  speed: number;
};

function Cloud({
  x,
  y,
  scale,
  duration,
  delay,
  width,
  direction,
  windSpeed,
  speed,
}: CloudProps) {
  const cloudWidth = CLOUD_VISUAL_WIDTH * scale;

  const leftOffscreen = -x - cloudWidth - 50;
  const rightOffscreen = width - x + 50;

  const startOffset = direction === 1 ? leftOffscreen : rightOffscreen;
  const endOffset = direction === 1 ? rightOffscreen : leftOffscreen;

  const offsetX = useSharedValue(startOffset);

  useEffect(() => {
    const adjustedDuration = duration / (windSpeed * speed);
    const timeout = setTimeout(() => {
      cancelAnimation(offsetX);
      offsetX.value = startOffset;
      offsetX.value = withRepeat(
        withTiming(endOffset, {
          duration: adjustedDuration,
          easing: Easing.linear,
        }),
        -1,
        false,
      );
    }, delay);
    return () => {
      clearTimeout(timeout);
      cancelAnimation(offsetX);
    };
  }, [windSpeed, duration, delay, startOffset, endOffset]);

  const animatedProps = useAnimatedProps(() => ({
    transform: `translate(${offsetX.value}, 0)`,
  }));

  return (
    <AnimatedG animatedProps={animatedProps}>
      <G transform={`translate(${x}, ${y}) scale(${scale})`}>
        <Circle cx="0" cy="0" r="20" fill="#FFFFFF" opacity="0.95" />
        <Circle cx="18" cy="-5" r="20" fill="#FFFFFF" opacity="0.95" />
        <Circle cx="36" cy="0" r="20" fill="#FFFFFF" opacity="0.95" />
        <Circle cx="18" cy="8" r="20" fill="#FFFFFF" opacity="0.95" />
      </G>
    </AnimatedG>
  );
}

type CloudLayerProps = {
  count?: number;
  windSpeed?: number;
  windDirection?: number;
};

export default function CloudLayer({
  count = 2,
  windSpeed = 1,
  windDirection = 0,
}: CloudLayerProps) {
  const { width, height } = useWindowDimensions();

  const direction = windDirection > 0 && windDirection < 180 ? -1 : 1;

  const clouds = useMemo(() => {
    const items: CloudProps[] = [];
    for (let i = 0; i < count; i++) {
      const variation =
        1 -
        WindConfig.cloudSpeedVariation +
        Math.random() * WindConfig.cloudSpeedVariation * 2;
      items.push({
        x: Math.random() * width * 0.6,
        y: Math.random() * height * 0.4,
        scale: 0.6 + Math.random() * 1.2,
        duration: 18000 + Math.random() * 12000,
        delay: Math.random() * 3000,
        width,
        direction,
        windSpeed,
        speed: variation,
      });
    }
    return items;
  }, [count, width, height, windSpeed, direction]);

  return (
    <View style={styles.container} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
        {clouds.map((cloud, i) => (
          <Cloud key={i} {...cloud} />
        ))}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
  },
});
