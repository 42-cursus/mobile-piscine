import React, { useMemo } from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import Svg, { Line, G } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";

const AnimatedG = Animated.createAnimatedComponent(G);

type DropProps = {
  x: number;
  y: number;
  length: number;
  speed: number;
  delay: number;
};

function RainDrop({ x, y, length, speed, delay }: DropProps) {
  const offsetY = useSharedValue(-200);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      offsetY.value = withRepeat(
        withTiming(600, { duration: speed, easing: Easing.linear }),
        -1,
        false,
      );
    }, delay);
    return () => clearTimeout(timeout);
  }, []);

  const animatedProps = useAnimatedProps(() => ({
    transform: `translate(0, ${offsetY.value})`,
  }));

  return (
    <AnimatedG animatedProps={animatedProps}>
      <Line
        x1={x}
        y1={y}
        x2={x}
        y2={y + length}
        stroke="#A8D0F0"
        strokeWidth={1.5}
        strokeLinecap="round"
        opacity={0.6}
      />
    </AnimatedG>
  );
}

type RainLayerProps = {
  drops?: number;
  windSpeed?: number;
};

export default function RainLayer({ drops = 30, windSpeed = 1 }: RainLayerProps) {
  const { width, height } = useWindowDimensions();

  const rainDrops = useMemo(() => {
    const items: DropProps[] = [];
    for (let i = 0; i < drops; i++) {
      items.push({
        x: Math.random() * width,
        y: Math.random() * -200,
        length: 8 + Math.random() * 12,
        speed: (600 + Math.random() * 400) / windSpeed,
        delay: Math.random() * 2000,
      });
    }
    return items;
  }, [drops, width, windSpeed]);

  return (
    <View style={styles.container} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
        {rainDrops.map((drop, i) => (
          <RainDrop key={i} {...drop} />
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
