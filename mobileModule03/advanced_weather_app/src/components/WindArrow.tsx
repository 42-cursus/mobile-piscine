import { Text } from "react-native";
import { colors } from "@/constants/theme";

const arrows = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"];

function arrowForDegrees(degrees: number): string {
  const toDirection = (degrees + 180) % 360;
  return arrows[Math.round(toDirection / 45) % 8];
}

interface Props {
  degrees: number;
  size?: number;
  color?: string;
}

/**
 * Displays a directional arrow for wind bearing.
 * Points in the direction the wind is blowing TO.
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
