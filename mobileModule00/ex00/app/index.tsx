import {Button, Text, TouchableOpacity, View} from "react-native";
import {StyleSheet} from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Hello :)</Text>
      <TouchableOpacity
          style={styles.button}
          onPress={() => {
            console.log("Button pressed")}}>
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
