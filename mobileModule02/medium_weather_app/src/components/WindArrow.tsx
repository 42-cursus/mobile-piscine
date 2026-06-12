import { Text } from "react-native";
import { colors } from "@/constants/theme";

const arrows = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"];

function arrowForDegrees(degrees: number): string {
  return arrows[Math.round(degrees / 45) % 8];
}

interface Props {
  degrees: number;
  size?: number;
  color?: string;
}

/**
 * Displays a directional arrow for wind bearing.
 * 0° → ↑, 90° → →, 180° → ↓, 270° → ←, etc.
 */
export default function WindArrow({
  degrees,
  size = 20,
  color = colors.primary,
}: Props) {
  return (
    <Text style={{ fontSize: size, color }}>{arrowForDegrees(degrees)}</Text>
  );
}
