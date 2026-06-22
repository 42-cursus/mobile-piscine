import { Platform, ViewProps } from "react-native";
import { GlassView } from "expo-glass-effect";
import { BlurView } from "expo-blur";
import { useBlurTarget } from "@/contexts/BlurTargetContext";

interface GlassCardProps extends ViewProps {
  isInteractive?: boolean;
  glassEffectStyle?: "clear" | "regular" | "none";
}

export default function GlassCard({
  children,
  style,
  isInteractive,
  glassEffectStyle,
  ...props
}: GlassCardProps) {
  const blurTarget = useBlurTarget();

  if (Platform.OS === "ios") {
    return (
      <GlassView
        style={style}
        isInteractive={isInteractive}
        glassEffectStyle={glassEffectStyle}
        {...props}
      >
        {children}
      </GlassView>
    );
  }

  return (
    <BlurView
      blurTarget={blurTarget}
      intensity={60}
      tint="light"
      blurMethod={blurTarget ? "dimezisBlurViewSdk31Plus" : "none"}
      style={style}
      {...props}
    >
      {children}
    </BlurView>
  );
}
