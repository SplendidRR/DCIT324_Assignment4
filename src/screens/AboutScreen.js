import React from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Ionicons name="information-circle-outline" size={48} color="#DC0A2D" />
      <Text style={styles.title}>About this App</Text>
      <Text style={styles.body}>
        This Pokedex app was built with React Native and Expo By Mawulorm. 
        It fetches live Pokemon data from PokeAPI
        (pokeapi.co) and demonstrates reusable components, props, state,
        navigation, and error handling. The app is designed to be responsive and
        user-friendly, providing a smooth experience for Pokemon enthusiasts.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 12,
    marginBottom: 8,
    color: "#1C1C1E",
  },
  body: {
    textAlign: "center",
    color: "#6B7076",
    lineHeight: 20,
  },
});
