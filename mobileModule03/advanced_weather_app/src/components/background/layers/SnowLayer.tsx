import React, { useMemo } from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import Svg, { Circle, G } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";

const AnimatedG = Animated.createAnimatedComponent(G);

type FlakeProps = {
  x: number;
  y: number;
  size: number;
  speed: number;
  sway: number;
  delay: number;
};

function SnowFlake({ x, y, size, speed, sway, delay }: FlakeProps) {
  const offsetY = useSharedValue(-50);
  const offsetX = useSharedValue(0);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      offsetY.value = withRepeat(
        withTiming(700, { duration: speed, easing: Easing.linear }),
        -1,
        false,
      );
      offsetX.value = withRepeat(
        withTiming(sway, {
          duration: speed * 0.8,
          easing: Easing.inOut(Easing.sin),
        }),
        -1,
        true,
      );
    }, delay);
    return () => clearTimeout(timeout);
  }, []);

  const animatedProps = useAnimatedProps(() => ({
    transform: `translate(${offsetX.value}, ${offsetY.value})`,
  }));

  return (
    <AnimatedG animatedProps={animatedProps}>
      <Circle cx={x} cy={y} r={size} fill="#FFFFFF" opacity={0.8} />
    </AnimatedG>
  );
}

type SnowLayerProps = {
  flakes?: number;
  windSpeed?: number;
};

export default function SnowLayer({ flakes = 30, windSpeed = 1 }: SnowLayerProps) {
  const { width, height } = useWindowDimensions();

  const snowFlakes = useMemo(() => {
    const items: FlakeProps[] = [];
    for (let i = 0; i < flakes; i++) {
      items.push({
        x: Math.random() * width,
        y: Math.random() * -100,
        size: 2 + Math.random() * 3,
        speed: (3000 + Math.random() * 4000) / windSpeed,
        sway: -15 + Math.random() * 30,
        delay: Math.random() * 5000,
      });
    }
    return items;
  }, [flakes, width, windSpeed]);

  return (
    <View style={styles.container} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
        {snowFlakes.map((flake, i) => (
          <SnowFlake key={i} {...flake} />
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
