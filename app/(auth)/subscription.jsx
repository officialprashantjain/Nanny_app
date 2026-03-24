import React from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import PlanSelection from "@/src/components/subscription/PlanSelection";
import { Colors } from "@/src/constants/colors";

const SubscriptionScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <PlanSelection 
        onComplete={() => router.replace("/(main)/Home")}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.screen,
  },
});

export default SubscriptionScreen;
