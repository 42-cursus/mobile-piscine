import { useContext } from "react";
import { View, StyleSheet } from "react-native";
import { GridContext } from "./CalculatorGrid";

type GridCellProps = {
  span?: number;
  children: React.ReactNode;
};

export default function GridCell({ span = 1, children }: GridCellProps) {
  const { cellWidth, gap } = useContext(GridContext);

  const width =
    cellWidth > 0 ? cellWidth * span + gap * (span - 1) : undefined;

  return (
    <View style={width !== undefined ? { width } : styles.flexCell}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flexCell: {
    flex: 1,
  },
});
