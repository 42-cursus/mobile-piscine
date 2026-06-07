import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Hello :)</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          console.log("Button pressed");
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
