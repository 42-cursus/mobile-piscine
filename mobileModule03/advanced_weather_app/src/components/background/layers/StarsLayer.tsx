import React, { useMemo } from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import Svg, { Circle } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type StarProps = {
  cx: number;
  cy: number;
  r: number;
  duration: number;
  delay: number;
};

function Star({ cx, cy, r, duration, delay }: StarProps) {
  const opacity = useSharedValue(0.3);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      opacity.value = withRepeat(
        withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      );
    }, delay);
    return () => clearTimeout(timeout);
  }, []);

  const animatedProps = useAnimatedProps(() => ({
    opacity: opacity.value,
  }));

  return (
    <AnimatedCircle
      cx={cx}
      cy={cy}
      r={r}
      fill="#FFFFFF"
      animatedProps={animatedProps}
    />
  );
}

type StarsLayerProps = {
  count?: number;
};

export default function StarsLayer({ count = 30 }: StarsLayerProps) {
  const { width, height } = useWindowDimensions();

  const stars = useMemo(() => {
    const items: StarProps[] = [];
    for (let i = 0; i < count; i++) {
      items.push({
        cx: Math.random() * width,
        cy: Math.random() * height * 0.6,
        r: 1 + Math.random() * 2,
        duration: 1500 + Math.random() * 2000,
        delay: Math.random() * 3000,
      });
    }
    return items;
  }, [count, width, height]);

  return (
    <View style={styles.container} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
        {stars.map((star, i) => (
          <Star key={i} {...star} />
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
