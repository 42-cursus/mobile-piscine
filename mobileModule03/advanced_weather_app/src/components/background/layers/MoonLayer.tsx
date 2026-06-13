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

export default function MoonLayer() {
  const floatY = useSharedValue(0);

  useEffect(() => {
    floatY.value = withRepeat(
      withTiming(-8, { duration: 5000, easing: Easing.inOut(Easing.sin) }),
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
          {/* Moon body */}
          <Circle cx="340" cy="70" r="30" fill="#F4F6F0" opacity="0.9" />
          {/* Shadow to create crescent */}
          <Circle cx="350" cy="65" r="28" fill="#314C8A" opacity="0.8" />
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
