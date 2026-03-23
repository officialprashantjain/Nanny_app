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
  { label: "1 team project", included: true },
  { label: "30-day version history", included: true },
  { label: "Unlimited cloud storage", included: true },
];

export default function PremiumPlanScreen() {
  const { name, priceAmount, priceCurrency } = useLocalSearchParams();
  const symbol = priceCurrency === "INR" ? "₹" : priceCurrency || "₹";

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
        <Text style={styles.planName}>{name || "Professional"}</Text>
        <Text style={styles.priceContainer}>
          <Text style={styles.currency}>{symbol}</Text>
          <Text style={styles.priceAmount}>{priceAmount || "499"}</Text>
          <Text style={styles.perMonth}>/ month</Text>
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
                color="#D97706"
              />
              <Text style={styles.featureText}>{feat.label}</Text>
            </View>
          ))}
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.ctaGold}>
          <Text style={styles.ctaGoldText}>Purchase Plan</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FDF8EE", // light warm background
  },

  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    backgroundColor: "#FFFFFF",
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
    paddingTop: 20,
    paddingBottom: 40,
    flexGrow: 1,
  },

  illustrationArea: {
    alignItems: "center",
    marginBottom: 24,
  },

  illustration: {
    width: 240,
    height: 240,
  },

  planName: {
    fontSize: 24,
    fontWeight: "600",
    color: "#92400E",
    marginBottom: 8,
    fontFamily: Fonts.regular,
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  priceContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: 20,
  },
  currency: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    fontFamily: Fonts.regular,
  },
  priceAmount: {
    fontSize: 48,
    fontWeight: "800",
    color: "#111827",
    fontFamily: Fonts.regular,
  },
  perMonth: {
    fontSize: 16,
    color: "#92400E",
    marginLeft: 4,
    fontFamily: Fonts.regular,
  },

  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 20,
  },

  featuresList: {
    marginBottom: 40,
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

  // 🔥 Gold Button
  ctaGold: {
    marginTop: 20,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    backgroundColor: "#F59E0B",
  },

  ctaGoldText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
    fontFamily: Fonts.regular,
  },
});