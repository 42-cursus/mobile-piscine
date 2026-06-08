import { CalculatorDefaults, Spacing } from "@/constants/theme";
import { createContext, useMemo, useState } from "react";
import { LayoutChangeEvent, StyleSheet, View } from "react-native";

export type GridContextValue = {
  cellWidth: number;
  gap: number;
};

export const GridContext = createContext<GridContextValue>({
  cellWidth: 0,
  gap: CalculatorDefaults.gap,
});

export type CalculatorGridProps = {
  children: React.ReactNode;
  columns?: number;
  gap?: number;
};

export default function CalculatorGrid({
  children,
  columns = CalculatorDefaults.columns,
  gap = CalculatorDefaults.gap,
}: CalculatorGridProps) {
  const [containerWidth, setContainerWidth] = useState(0);

  const contextValue = useMemo<GridContextValue>(() => {
    const cellWidth =
      containerWidth > 0 ? (containerWidth - gap * (columns - 1)) / columns : 0;
    return { cellWidth, gap };
  }, [containerWidth, columns, gap]);

  const handleLayout = (event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  };

  return (
    <GridContext.Provider value={contextValue}>
      <View onLayout={handleLayout} style={[styles.grid, { gap }]}>
        {children}
      </View>
    </GridContext.Provider>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingBottom: Spacing.small,
  },
});
