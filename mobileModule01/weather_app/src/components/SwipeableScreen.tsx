import { WeatherDefaults } from "@/constants/theme";
import { useRouter, usePathname } from "expo-router";
import { useRef } from "react";
import { PanResponder, View, type ViewProps } from "react-native";

const routes = ["/", "/today", "/weekly"] as const;
type Route = (typeof routes)[number];

export default function SwipeableScreen({
  children,
  style,
  ...props
}: ViewProps) {
  const { swipeThreshold } = WeatherDefaults;
  const router = useRouter();
  const pathname = usePathname();

  const pathnameRef = useRef(pathname);
  pathnameRef.current = pathname;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gs) =>
        Math.abs(gs.dx) > 10 && Math.abs(gs.dy) < 20,
      onPanResponderRelease: (_, gs) => {
        const current = pathnameRef.current as Route;
        const idx = routes.indexOf(current);
        if (idx === -1) return;

        if (gs.dx < -swipeThreshold && idx < routes.length - 1) {
          router.push(routes[idx + 1]);
        } else if (gs.dx > swipeThreshold && idx > 0) {
          router.push(routes[idx - 1]);
        }
      },
    }),
  ).current;

  return (
    <View style={style} {...panResponder.panHandlers} {...props}>
      {children}
    </View>
  );
}
