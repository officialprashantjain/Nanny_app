import React from "react";
import { View, StyleSheet, Text, ImageBackground } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import AuthButton from "../../../src/components/ui/auth/AuthButton";
import { Ionicons } from "@expo/vector-icons";

const Congrats = () => {
  const handleHome = () => {
    // Navigate to home or welcome
    router.replace("/main/Home");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.successContainer}>
          <View style={styles.checkCircle}>
            <Ionicons name="checkmark" size={60} color={Colors.white} />
          </View>

          <Text style={styles.title}>Congrats!</Text>
          <Text style={styles.description}>
            You have signed up successfully. Go to Home & start exploring
            courses
          </Text>
        </View>

        <AuthButton
          title="Go to Home"
          onPress={handleHome}
          style={styles.homeButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.screen,
  },
  content: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  successContainer: {
    alignItems: "center",
    marginBottom: 50,
  },
  checkCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
    fontFamily: Fonts.regular,
  },
  description: {
    fontSize: 16,
    color: Colors.text.secondary,
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 20,
    fontFamily: Fonts.regular,
  },
  homeButton: {
    width: "100%",
    position: "absolute",
    bottom: 40,
    left: 25,
    right: 25,
  },
});

export default Congrats;
