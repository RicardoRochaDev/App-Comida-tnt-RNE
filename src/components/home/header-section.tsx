import { StyleSheet, Text, View } from "react-native";

export function HeaderSection() {
  return (
    <View style={{ backgroundColor: "#e57171" }}>
      <Text>CURATED FLAVORS</Text>
      <Text style={styles.titulo}>The art of conscious discovery.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    //marginBottom: 10,
  },
});
