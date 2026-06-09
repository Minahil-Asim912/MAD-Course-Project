import React, { useEffect } from "react";

import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

export default function SplashScreen({
  navigation,
}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Login");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={["#6C63FF", "#5A4FCF"]}
      style={styles.container}
    >
      <Image
        source={require("../assets/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>
        Bazaar
      </Text>

      <Text style={styles.subtitle}>
        Modern Fashion Store
      </Text>

      <ActivityIndicator
        size="large"
        color="#fff"
        style={{ marginTop: 40 }}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: 120,
    height: 120,
    marginBottom: 25,
  },

  title: {
    fontSize: 40,
    color: "#fff",
    fontWeight: "bold",
  },

  subtitle: {
    color: "#E5DEFF",
    fontSize: 16,
    marginTop: 10,
  },
});