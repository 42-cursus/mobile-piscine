import React, { useEffect, useMemo } from "react";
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

type CloudProps = {
  x: number;
  y: number;
  scale: number;
  duration: number;
  delay: number;
};

function Cloud({ x, y, scale, duration, delay }: CloudProps) {
  const offsetX = useSharedValue(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      offsetX.value = withRepeat(
        withTiming(40, { duration, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      );
    }, delay);
    return () => clearTimeout(timeout);
  }, []);

  const animatedProps = useAnimatedProps(() => ({
    transform: `translate(${offsetX.value}, 0)`,
  }));

  return (
    <AnimatedG animatedProps={animatedProps}>
      <G transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* Cloud composed of overlapping circles */}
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
};

export default function CloudLayer({ count = 2 }: CloudLayerProps) {
  const { width, height } = useWindowDimensions();

  const clouds = useMemo(() => {
    const items: CloudProps[] = [];
    for (let i = 0; i < count; i++) {
      items.push({
        x: Math.random() * width * 0.6,
        y: Math.random() * height * 0.4,
        scale: 0.6 + Math.random() * 1.2,
        duration: 6000 + Math.random() * 4000,
        delay: Math.random() * 3000,
      });
    }
    return items;
  }, [count, width, height]);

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
