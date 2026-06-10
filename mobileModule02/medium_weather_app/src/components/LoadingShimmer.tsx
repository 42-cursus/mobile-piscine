import { useMemo } from "react";
import { StyleSheet } from "react-native";
import ShimmerText from "react-native-shimmer-text";
import { FontSizes, colors } from "@/constants/theme";

const LOADING_PHRASES = [
  "Summoning the clouds...",
  "Shaking the thermometer...",
  "Reading the wind's mind...",
  "Bribing the weather gods...",
  "Polishing the raindrops...",
  "Teaching snowflakes to fall...",
  "Calibrating the sunshine...",
  "Herding the cumulus clouds...",
  "Charging the lightning bolts...",
  "Convincing the sun to come out...",
  "Dusting off the snow...",
  "Warming up the forecast...",
  "Untangling the weather data...",
  "Feeding the weather station hamsters...",
  "Consulting the weather rock...",
  "Checking if it's raining cats and dogs...",
  "Deploying the umbrella protocol...",
  "Tickling the barometer...",
  "Whistling for the wind...",
  "Negotiating with the atmosphere...",
];

interface Props {
  /** Optional custom phrase, otherwise a random one is picked */
  phrase?: string;
}

const shimmerColors = {
  dark: {
    text: colors.textMuted,
    shimmer: {
      start: colors.textMuted,
      middle: colors.text,
      end: colors.textMuted,
    },
  },
};

export default function LoadingShimmer({ phrase: customPhrase }: Props) {
  const phrase = useMemo(
    () =>
      customPhrase ??
      LOADING_PHRASES[Math.floor(Math.random() * LOADING_PHRASES.length)],
    [customPhrase],
  );

  return (
    <ShimmerText
      size="lg"
      duration={2.5}
      direction="ltr"
      colors={shimmerColors}
      style={styles.text}
    >
      {phrase}
    </ShimmerText>
  );
}

const styles = StyleSheet.create({
  text: {
    fontStyle: "italic",
  },
});
