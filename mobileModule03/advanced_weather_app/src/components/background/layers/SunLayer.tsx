import React, { useEffect } from "react";
import { View, StyleSheet } from "react-native";
import Svg, { Circle, G } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";

const AnimatedG = Animated.createAnimatedComponent(G);

export default function SunLayer() {
  const floatY = useSharedValue(0);

  useEffect(() => {
    floatY.value = withRepeat(
      withTiming(12, { duration: 4000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
  }, []);

  const animatedProps = useAnimatedProps(() => ({
    transform: `translate(0, ${floatY.value})`,
  }));

  return (
    <View style={styles.container} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 400 400">
        <AnimatedG animatedProps={animatedProps}>
          {/* Sun core */}
          <Circle cx="320" cy="80" r="40" fill="#FFD700" opacity="0.9" />
          {/* Soft glow */}
          <Circle cx="320" cy="80" r="60" fill="#FFD700" opacity="0.3" />
          <Circle cx="320" cy="80" r="80" fill="#FFD700" opacity="0.1" />
        </AnimatedG>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
  },
});
