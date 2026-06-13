import { createContext, useContext, useRef } from "react";
import { View, StyleSheet, Platform } from "react-native";
import { BlurTargetView } from "expo-blur";
import WeatherBackground from "@/components/background/WeatherBackground";

const BlurTargetContext = createContext<React.RefObject<View | null> | undefined>(
  undefined,
);

export function useBlurTarget() {
  return useContext(BlurTargetContext);
}

interface Props {
  children: React.ReactNode;
}

export default function ScreenWrapper({ children }: Props) {
  const targetRef = useRef<View | null>(null);

  const bg = <WeatherBackground />;

  return (
    <View style={styles.container}>
      {Platform.OS === "android" ? (
        <BlurTargetView ref={targetRef} style={StyleSheet.absoluteFill}>
          {bg}
        </BlurTargetView>
      ) : (
        bg
      )}
      <BlurTargetContext.Provider value={targetRef}>
        {children}
      </BlurTargetContext.Provider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
