import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Colors } from "../../../../../src/constants/colors";
import { Fonts } from "../../../../../src/constants/fonts";
import subscriptionService from "../../../../../src/services/subscriptionService";

const MAP_PLAN_STYLING = {
  FREE: {
    id: "free",
    tier: "Starter",
    route: "/(main)/menu_drawer/profile/subscription/free",
    buttonType: "outline",
    bg: "#FFFFFF",
  },
  PRO: {
    id: "pro",
    tier: "Professional",
    route: "/(main)/menu_drawer/profile/subscription/premium",
    buttonType: "gold",
    bg: "#FFF8E7",
  },
  PREMIUM: {
    id: "premium",
    tier: "Premium",
    route: "/(main)/menu_drawer/profile/subscription/pro",
    buttonType: "dark",
    bg: "#F9FAFB",
  },
};

const PricingCard = ({ plan }) => {
  const styling = MAP_PLAN_STYLING[plan.name.toUpperCase()] || MAP_PLAN_STYLING.PREMIUM;
  const isFree = plan.price?.amount === 0 || plan.billingCycle === "free";

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: styling.bg }]}
      onPress={() => router.push({ pathname: styling.route, params: { planId: plan._id, name: plan.name, priceAmount: plan.price.amount, priceCurrency: plan.price.currency } })}
      activeOpacity={0.9}
    >
      {/* Illustration */}
      <View style={styles.imageWrapper}>
        <Image
          source={require("../../../../../assets/svgs/illustration.svg")}
          style={styles.image}
          contentFit="contain"
        />
      </View>

      {/* Text Content */}
      <Text style={styles.tier}>{styling.tier}</Text>
      <Text style={styles.name}>{plan.name}</Text>

      {!isFree ? (
        <Text style={styles.price}>
          {plan.price.currency === "INR" ? "₹" : plan.price.currency}
          {plan.price.amount} <Text style={styles.sub}>Per month</Text>
        </Text>
      ) : (
        <Text style={styles.free}>Free Forever</Text>
      )}

      {/* Button */}
      <TouchableOpacity
        style={[
          styles.button,
          styling.buttonType === "outline" && styles.outlineBtn,
          styling.buttonType === "gold" && styles.goldBtn,
          styling.buttonType === "dark" && styles.darkBtn,
        ]}
        onPress={() => router.push({ pathname: styling.route, params: { planId: plan._id, name: plan.name, priceAmount: plan.price.amount, priceCurrency: plan.price.currency } })}
      >
        <Text
          style={[
            styles.buttonText,
            styling.buttonType === "outline" && styles.outlineText,
          ]}
        >
          Get Started
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default function SubscriptionScreen() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("SubscriptionScreen: Mounted");
    loadPlans();
    return () => console.log("SubscriptionScreen: Unmounted");
  }, []);

  const loadPlans = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await subscriptionService.getAllPlans();
      setPlans(data);
    } catch (err) {
      setError("Failed to load subscription plans. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Loading plans...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Image
            source={require("../../../../../assets/svgs/back-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
          <Text style={styles.backText}>Manage Subscription</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {plans.length > 0 ? (
          plans.map((plan) => <PricingCard key={plan._id} plan={plan} />)
        ) : (
          <View style={styles.center}>
            <Text style={styles.errorText}>{error || "No active plans found."}</Text>
            <TouchableOpacity onPress={loadPlans} style={styles.retryBtn}>
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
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
  scroll: {
    padding: 20,
    gap: 16,
  },
  card: {
    borderRadius: 16,
    padding: 18,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  imageWrapper: {
    marginBottom: 12,
  },
  image: {
    width: 90,
    height: 90,
  },
  tier: {
    fontSize: 12,
    color: "#9CA3AF",
    marginBottom: 4,
    fontFamily: Fonts.regular,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 6,
    fontFamily: Fonts.regular,
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 10,
    fontFamily: Fonts.regular,
  },
  sub: {
    fontSize: 13,
    color: "#9CA3AF",
  },
  free: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 10,
  },
  button: {
    width: "100%",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: "#374151",
  },
  goldBtn: {
    backgroundColor: "#F59E0B",
  },
  darkBtn: {
    backgroundColor: "#1E3A5F",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
    fontFamily: Fonts.regular,
  },
  outlineText: {
    color: "#374151",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  errorText: {
    fontSize: 14,
    color: "#EF4444",
    textAlign: "center",
    marginBottom: 20,
    fontFamily: Fonts.regular,
  },
  retryBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
});