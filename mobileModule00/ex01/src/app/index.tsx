import { useState } from "react";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

export default function Index() {
  const [isHelloWorld, setIsHelloWorld] = useState(false);
  const buttonText = isHelloWorld ? "Hello World!" : "Goodbye World!";

  return (
    <View style={styles.container}>
      <Text>{buttonText}</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          console.log("Button pressed");
          setIsHelloWorld(!isHelloWorld);
        }}
      >
        <Text style={styles.buttonText}>I'm a button</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  button: {
    alignItems: "center",
    backgroundColor: "indigo",
    borderRadius: 25,
    justifyContent: "center",
    padding: 15,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
