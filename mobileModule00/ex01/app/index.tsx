import {useState} from "react";
import {StyleSheet, Text, TouchableOpacity, View} from "react-native";

export default function Index() {
  const [isHelloWorld, setIsHelloWorld] = useState(false);
  let buttonText = isHelloWorld ? "Hello World!" : "Goodbye World!";

  return (
      <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
      >
        <Text>{buttonText}</Text>
        <TouchableOpacity
            style={styles.button}
            onPress={() => setIsHelloWorld(!isHelloWorld)}>
          <Text style={styles.buttonText}>I'm a button</Text>
        </TouchableOpacity>
      </View>
  );
}

const styles = StyleSheet.create({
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
  }
});
