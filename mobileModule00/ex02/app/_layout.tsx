import CalculatorScreen from "@/app/index";
import ModalScreen from "@/app/modal";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <SafeAreaProvider>
      <CalculatorScreen />
    </SafeAreaProvider>

    // <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
    //   <Stack>
    //     <Stack.Screen name="index" options={{ title: "Calculator" }} />
    //     <Stack.Screen name="modal" options={{ presentation: "modal", title: "Modal" }} />
    //   </Stack>
    //   <StatusBar style="auto" />
    // </ThemeProvider>
  );
}
