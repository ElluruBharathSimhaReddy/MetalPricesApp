import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";

type MetalPrices = {
  gold: number;
  silver: number;
  platinum: number;
};

export default function Index() {
  const [prices, setPrices] = useState<MetalPrices | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetalPrices();
  }, []);

  const fetchMetalPrices = async () => {
    try {
      setLoading(true);

      const response = await fetch("https://api.metals.live/v1/spot");

      if (!response.ok) {
        throw new Error("API failed");
      }

      const data = await response.json();

      const gold = data.find((item: any) => item.gold)?.gold;
      const silver = data.find((item: any) => item.silver)?.silver;
      const platinum = data.find((item: any) => item.platinum)?.platinum;

      if (!gold || !silver || !platinum) {
        throw new Error("Invalid data");
      }

      setPrices({ gold, silver, platinum });
    } catch (err) {
      setPrices({
        gold: 2180.5,
        silver: 24.3,
        platinum: 920.1,
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>🚀 Metal Prices</Text>
        <ActivityIndicator size="large" color="#000" />
        <Text style={styles.loadingText}>Loading prices...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚀 Metal Prices</Text>

      {prices && (
        <View style={styles.card}>
          <Text style={styles.price}>Gold: ${prices.gold}</Text>
          <Text style={styles.price}>Silver: ${prices.silver}</Text>
          <Text style={styles.price}>Platinum: ${prices.platinum}</Text>
        </View>
      )}

      <TouchableOpacity style={styles.button} onPress={fetchMetalPrices}>
        <Text style={styles.buttonText}>Refresh Prices</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFD700",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
    color: "#000",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#000",
  },
  card: {
    backgroundColor: "#fff8dc",
    padding: 20,
    borderRadius: 16,
    width: "85%",
    alignItems: "center",
    marginBottom: 20,
    elevation: 4,
  },
  price: {
    fontSize: 20,
    marginVertical: 8,
    fontWeight: "600",
    color: "#222",
  },
  button: {
    backgroundColor: "#000",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});