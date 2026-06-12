import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, Spacing } from "@/constants/theme";
import SearchLocationInput from "@/components/SearchLocationInput";
import { useContext } from "react";
import { SearchContext } from "@/contexts/SearchContext";

export default function TopBar() {
  const insets = useSafeAreaInsets();
  const { query, setQuery } = useContext(SearchContext);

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
      <SearchLocationInput query={query} onQueryChange={setQuery} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    paddingVertical: Spacing.two,
  },
});
