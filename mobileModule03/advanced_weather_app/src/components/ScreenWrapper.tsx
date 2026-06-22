import { createContext, useContext, useRef } from "react";
import { View, StyleSheet, Platform } from "react-native";
import { BlurTargetView } from "expo-blur";
import { useIsFocused } from "@react-navigation/native";
import WeatherBackground from "@/components/background/WeatherBackground";
import { BlurTargetContext } from "@/contexts/BlurTargetContext";

interface Props {
  children: React.ReactNode;
}

export function useBlurTarget() {
  return useContext(BlurTargetContext);
}

export default function ScreenWrapper({ children }: Props) {
  const isFocused = useIsFocused();
  const targetRef = useRef<View | null>(null);

  const bg = <WeatherBackground active={isFocused} />;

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
