import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../../../../src/constants/colors";
import { Fonts } from "../../../../../src/constants/fonts";

const FEATURES = [
  { label: "Unlimited files in draft", included: true },
  { label: "Unlimited viewers and commenters", included: true },
  { label: "Unlimited editors on 3 team files", included: true },
  { label: "1 team project", included: false },
  { label: "30-day version history", included: false },
  { label: "Unlimited cloud storage", included: false },
];

export default function FreePlanScreen() {
  const { name, priceAmount, priceCurrency } = useLocalSearchParams();
  const isFree = !priceAmount || priceAmount === "0";

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Image
            source={require("../../../../../assets/svgs/back-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
          <Text style={styles.backText}>Subscription Plans</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Illustration */}
        <View style={styles.illustrationArea}>
          <Image
            source={require("../../../../../assets/svgs/illustration.svg")}
            style={styles.illustration}
            contentFit="contain"
          />
        </View>

        {/* Plan Info */}
        <Text style={styles.tierLabel}>Starter</Text>
        <Text style={styles.planName}>{name || "Free"}</Text>
        <Text style={styles.perMonth}>
          {isFree ? "Free Forever" : "Per month"}
        </Text>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Features */}
        <View style={styles.featuresList}>
          {FEATURES.map((feat, i) => (
            <View key={i} style={styles.featureRow}>
              <Ionicons
                name="checkmark"
                size={18}
                color={feat.included ? "#111827" : "#D1D5DB"}
              />
              <Text
                style={[
                  styles.featureText,
                  !feat.included && styles.featureTextDim,
                ]}
              >
                {feat.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Button */}
        {/* <TouchableOpacity style={styles.ctaOutline}>
          <Text style={styles.ctaOutlineText}>Get Started</Text>
        </TouchableOpacity> */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF", // full white like clean UI
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },

  backBtn: {
    flexDirection: "row",
    alignItems: "center",
  },

  backIcon: {
    width: 20,
    height: 20,
    marginRight: 6,
  },

  backText: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },

  illustrationArea: {
    alignItems: "center",
    marginBottom: 20,
  },

  illustration: {
    width: 240,
    height: 240,
  },

  tierLabel: {
    fontSize: 14,
    color: "#9CA3AF",
    marginBottom: 4,
    fontFamily: Fonts.regular,
  },

  planName: {
    fontSize: 42,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 2,
    fontFamily: Fonts.regular,
  },

  perMonth: {
    fontSize: 14,
    color: "#9CA3AF",
    marginBottom: 20,
    fontFamily: Fonts.regular,
  },

  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 20,
  },

  featuresList: {
    marginBottom: 30,
  },

  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  featureText: {
    fontSize: 15,
    color: "#374151",
    marginLeft: 10,
    fontFamily: Fonts.regular,
  },

  featureTextDim: {
    color: "#D1D5DB",
  },

  ctaOutline: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  ctaOutlineText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    fontFamily: Fonts.regular,
  },
});