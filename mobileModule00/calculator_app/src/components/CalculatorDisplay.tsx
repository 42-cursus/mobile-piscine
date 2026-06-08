import { useRef } from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { Colors, FontSizes, Spacing } from "@/constants/theme";
import useOrientation from "@/hooks/useOrientation";

export type CalculatorDisplayProps = {
  expression?: string;
  result?: string;
};

export default function CalculatorDisplay({
  expression = "0",
  result = "0",
}: CalculatorDisplayProps) {
  const isLandscape = useOrientation();
  const expressionRef = useRef<ScrollView>(null);
  const resultRef = useRef<ScrollView>(null);

  const expressionSize = isLandscape ? FontSizes.medium : FontSizes.large;
  const resultSize = isLandscape ? FontSizes.xlarge : FontSizes.xxlarge;

  return (
    <View style={styles.container}>
      {!!expression && expression !== "0" && (
        <ScrollView
          ref={expressionRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          onContentSizeChange={() =>
            expressionRef.current?.scrollToEnd({ animated: false })
          }
        >
          <Text
            numberOfLines={1}
            style={[styles.expression, { fontSize: expressionSize }]}
          >
            {expression}
          </Text>
        </ScrollView>
      )}
      <ScrollView
        ref={resultRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onContentSizeChange={() =>
          resultRef.current?.scrollToEnd({ animated: false })
        }
      >
        <Text
          numberOfLines={1}
          style={[styles.result, { fontSize: resultSize }]}
        >
          {result}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.small,
    width: "100%",
  },
  scrollContent: {
    flexGrow: 1,
  },
  expression: {
    color: Colors.textMuted,
    textAlign: "right",
    minWidth: "100%",
  },
  result: {
    color: Colors.text,
    textAlign: "right",
    minWidth: "100%",
  },
});
