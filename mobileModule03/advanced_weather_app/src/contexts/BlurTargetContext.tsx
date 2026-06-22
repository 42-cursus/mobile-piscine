import { createContext, useContext } from "react";
import type { View } from "react-native";

export const BlurTargetContext = createContext<
  React.RefObject<View | null> | undefined
>(undefined);

export function useBlurTarget() {
  return useContext(BlurTargetContext);
}
