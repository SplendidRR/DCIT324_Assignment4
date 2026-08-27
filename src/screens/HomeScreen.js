import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PokemonCard from "../components/PokemonCard";

const POKEMON_LIST_URL = "https://pokeapi.co/api/v2/pokemon?limit=40";

// Pulls the numeric id out of a PokeAPI resource URL, e.g.
// "https://pokeapi.co/api/v2/pokemon/25/" -> 25
function extractIdFromUrl(url) {
  const parts = url.split("/").filter(Boolean);
  return Number(parts[parts.length - 1]);
}

function getArtworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export default function HomeScreen({ navigation }) {
  const [pokemonList, setPokemonList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function fetchPokemon() {
      setIsLoading(true);
      setHasError(false);
      try {
        const response = await fetch(POKEMON_LIST_URL);
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();

        const withIdsAndImages = data.results.map((entry) => {
          const id = extractIdFromUrl(entry.url);
          return {
            id,
            name: entry.name,
            image: getArtworkUrl(id),
          };
        });

        if (isMounted) {
          setPokemonList(withIdsAndImages);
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

    fetchPokemon();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#DC0A2D" />
        <Text style={styles.loadingText}>Loading Pokemon...</Text>
      </SafeAreaView>
    );
  }

  if (hasError) {
    return (
      <SafeAreaView style={styles.centered}>
        <Ionicons name="alert-circle-outline" size={40} color="#DC0A2D" />
        <Text style={styles.errorText}>
          Couldn't load Pokemon. Please check your connection and try again.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pokedex</Text>
      </View>
      <FlatList
        data={pokemonList}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <PokemonCard
            name={item.name}
            image={item.image}
            number={item.id}
            onPress={() =>
              navigation.navigate("Details", { name: item.name, id: item.id })
            }
          />
        )}
      />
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
  loadingText: {
    marginTop: 12,
    color: "#6B7076",
  },
  errorText: {
    marginTop: 12,
    textAlign: "center",
    color: "#6B7076",
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  listContent: {
    paddingHorizontal: 8,
    paddingBottom: 24,
  },
});
