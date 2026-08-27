import React from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

function PlaceholderScreen({ icon, title, message }) {
  return (
    <SafeAreaView style={styles.container}>
      <Ionicons name={icon} size={48} color="#DC0A2D" />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{message}</Text>
    </SafeAreaView>
  );
}

export function SettingsScreen() {
  return (
    <PlaceholderScreen
      icon="settings-outline"
      title="Settings"
      message="App preferences would live here."
    />
  );
}

export function HelpScreen() {
  return (
    <PlaceholderScreen
      icon="help-circle-outline"
      title="Help & Support"
      message="Reach out to us if you run into any issues using the app."
    />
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
