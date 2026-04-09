import { CalculatorButtonLayoutProps } from "@/components/calculator/CalculatorButton";
import {
    Children,
    cloneElement,
    isValidElement,
    ReactElement,
    ReactNode,
    useMemo,
    useState,
} from "react";
import { LayoutChangeEvent, StyleSheet, View } from "react-native";

type CalculatorGridProps = {
  children: ReactNode;
  columns?: number;
  gap?: number;
};

export default function CalculatorGrid({ children, columns = 4, gap = 8 }: CalculatorGridProps) {
  const [containerWidth, setContainerWidth] = useState(0);
  const safeColumns = Math.max(1, Math.floor(columns));
  const safeGap = Math.max(0, gap);

  const cellWidth = useMemo(() => {
    if (containerWidth <= 0) {
      return 0;
    }
    const availableWidth = containerWidth - safeGap * (safeColumns - 1);
    return Math.max(0, availableWidth / safeColumns);
  }, [containerWidth, safeColumns, safeGap]);

  const handleLayout = (event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  };

  return (
    <View onLayout={handleLayout} style={[styles.grid, { gap: safeGap }]}>
      {Children.map(children, (child) => {
        if (!isValidElement(child)) {
          return child;
        }

        return cloneElement(child as ReactElement<CalculatorButtonLayoutProps>, {
          layoutCellWidth: cellWidth,
          layoutColumns: safeColumns,
          layoutGap: safeGap,
        });
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    // width: "100%",
  },
});
