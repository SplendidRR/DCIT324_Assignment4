import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

/**
 * PokemonCard
 * A reusable presentational component. It receives the Pokemon's
 * name, image, and number purely through props, and manages its own
 * "favourite" toggle using local state (as required by the assignment).
 *
 * Props:
 *  - name    {string}   Pokemon name
 *  - image   {string}   URL of the Pokemon artwork
 *  - number  {number}   Pokedex number
 *  - onPress {function} Called when the card body is tapped (navigation)
 */
export default function PokemonCard({ name, image, number, onPress }) {
  const [isFavourite, setIsFavourite] = useState(false);

  const toggleFavourite = () => setIsFavourite((prev) => !prev);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
      </View>

      <Text style={styles.number}>#{String(number).padStart(3, "0")}</Text>
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>

      <TouchableOpacity
        style={styles.favouriteButton}
        onPress={toggleFavourite}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons
          name={isFavourite ? "heart" : "heart-outline"}
          size={20}
          color={isFavourite ? "#DC0A2D" : "#9AA0A6"}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#F4F5F7",
    borderRadius: 14,
    margin: 8,
    padding: 12,
    alignItems: "center",
    position: "relative",
  },
  imageWrap: {
    width: 84,
    height: 84,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 80,
    height: 80,
  },
  number: {
    fontSize: 12,
    color: "#9AA0A6",
    marginTop: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1C1C1E",
    textTransform: "capitalize",
    marginTop: 2,
  },
  favouriteButton: {
    position: "absolute",
    top: 8,
    right: 8,
  },
});
