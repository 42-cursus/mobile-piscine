import AppButton, { impactStyles } from "@/components/app-button";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CalculatorScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {impactStyles.map((impact) => (
        <AppButton key={impact.label} label={impact.label} impactStyle={impact.style} />
      ))}
      {/*<ThemedView style={styles.topContainer}>*/}
      {/*  <ThemedText>0</ThemedText>*/}
      {/*  <ThemedText>0</ThemedText>*/}
      {/*</ThemedView>*/}
      {/*<ThemedView style={styles.buttonsContainer}></ThemedView>*/}
    </SafeAreaView>
  );
}
