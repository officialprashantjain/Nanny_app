import React, { useEffect } from "react";
import { View, Text, StyleSheet, Dimensions, StatusBar } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Fonts } from "../../../src/constants/fonts";
import { Colors } from "../../../src/constants/colors";

const { width, height } = Dimensions.get("window");

export default function SplashScreen() {
  // Auto-navigate to welcome after 2.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/main/onboarding/welcome");
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      {/* Gradient: white (top) → #7DABA0 (bottom half) */}
      <LinearGradient
        colors={["#FFFFFF", "#FFFFFF", "#7DABA0"]}
        locations={[0, 0.6, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* text of splash screen */}
      <Text style={[styles.logo, { fontFamily: Fonts.regular }]}>
        Hey Shishu
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width,
    height,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    fontSize: 52,
    color: Colors.primary,
    textAlign: "center",
    fontWeight: "400",
    letterSpacing: 0,
  },
});
