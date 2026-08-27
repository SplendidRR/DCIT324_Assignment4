import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const TYPE_COLORS = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

export default function DetailsScreen({ route }) {
  const { name, id } = route.params;
  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchDetails() {
      setIsLoading(true);
      setHasError(false);
      try {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${id}`
        );
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        if (isMounted) {
          setDetails(data);
        }
      } catch (error) {
        if (isMounted) {
          setHasError(true);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchDetails();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#DC0A2D" />
      </SafeAreaView>
    );
  }

  if (hasError || !details) {
    return (
      <SafeAreaView style={styles.centered}>
        <Ionicons name="alert-circle-outline" size={40} color="#DC0A2D" />
        <Text style={styles.errorText}>
          Couldn't load details for {name}. Please try again.
        </Text>
      </SafeAreaView>
    );
  }

  const artworkUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.number}>#{String(id).padStart(3, "0")}</Text>
        <Text style={styles.name}>{name}</Text>

        <Image source={{ uri: artworkUrl }} style={styles.image} resizeMode="contain" />

        <View style={styles.typeRow}>
          {details.types.map((t) => (
            <View
              key={t.type.name}
              style={[
                styles.typeBadge,
                { backgroundColor: TYPE_COLORS[t.type.name] || "#9AA0A6" },
              ]}
            >
              <Text style={styles.typeText}>{t.type.name}</Text>
            </View>
          ))}
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{(details.height / 10).toFixed(1)} m</Text>
            <Text style={styles.statLabel}>Height</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{(details.weight / 10).toFixed(1)} kg</Text>
            <Text style={styles.statLabel}>Weight</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    backgroundColor: "#FFFFFF",
  },
  errorText: {
    marginTop: 12,
    textAlign: "center",
    color: "#6B7076",
  },
  scrollContent: {
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  number: {
    fontSize: 14,
    color: "#9AA0A6",
  },
  name: {
    fontSize: 28,
    fontWeight: "700",
    textTransform: "capitalize",
    color: "#1C1C1E",
    marginTop: 2,
  },
  image: {
    width: 220,
    height: 220,
    marginVertical: 16,
  },
  typeRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
  typeBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    marginHorizontal: 4,
  },
  typeText: {
    color: "#FFFFFF",
    fontWeight: "600",
    textTransform: "capitalize",
  },
  statsRow: {
    flexDirection: "row",
    backgroundColor: "#F4F5F7",
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 32,
    width: "100%",
    justifyContent: "space-around",
  },
  statBox: {
    alignItems: "center",
  },
  statDivider: {
    width: 1,
    backgroundColor: "#E1E3E6",
  },
  statValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  statLabel: {
    fontSize: 12,
    color: "#9AA0A6",
    marginTop: 2,
  },
});
