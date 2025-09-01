import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rick & Morty Explorer</Text>
      <Button
        title="Ver Personajes"
        onPress={() => navigation.navigate("Personajes")}
      />
      <Button
        title="Ver Favoritos"
        onPress={() => navigation.navigate("Favoritos")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },
});
