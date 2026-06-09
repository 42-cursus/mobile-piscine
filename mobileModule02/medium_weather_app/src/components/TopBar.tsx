import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, Spacing } from "@/constants/theme";
import SearchLocationInput from "@/components/SearchLocationInput";

interface Props {
  query: string;
  onChangeText: (text: string) => void;
}

export default function TopBar({ query, onChangeText }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: Math.max(insets.top, Spacing.three),
          paddingHorizontal: Math.max(insets.left, Spacing.three),
        },
      ]}
    >
      <SearchLocationInput query={query} onChangeText={onChangeText} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    paddingVertical: Spacing.two,
  },
});
