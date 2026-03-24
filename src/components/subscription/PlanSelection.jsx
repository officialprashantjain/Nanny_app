import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedPlans } from "@/src/redux/slices/userSlice";
import { router } from "expo-router";
import { Colors } from "@/src/constants/colors";
import { Fonts } from "@/src/constants/fonts";
import { Image } from "expo-image";
import subscriptionService from "@/src/services/subscriptionService";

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

const PricingCard = ({ plan, isSelected, onSelect, mode }) => {
  const styling = MAP_PLAN_STYLING[plan.name.toUpperCase()] || MAP_PLAN_STYLING.PREMIUM;
  const isFree = plan.price?.amount === 0 || plan.billingCycle === "free";

  const handlePress = () => {
    if (mode === "onboarding") {
      onSelect(plan.name);
    } else {
      router.push({
        pathname: styling.route,
        params: {
          planId: plan._id,
          name: plan.name,
          priceAmount: plan.price.amount,
          priceCurrency: plan.price.currency,
        },
      });
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: styling.bg },
        isSelected && mode === "onboarding" && styles.selectedCard,
      ]}
      onPress={handlePress}
      activeOpacity={0.9}
    >
      {/* Selection Checkbox for Onboarding */}
      {mode === "onboarding" && (
        <View style={styles.selectionIndicator}>
          <View style={[styles.checkbox, isSelected && styles.checkboxActive]}>
            {isSelected && <Text style={styles.checkIcon}>✓</Text>}
          </View>
        </View>
      )}

      {/* Illustration */}
      <View style={styles.imageWrapper}>
        <Image
          source={require("@/assets/svgs/illustration.svg")}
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

      {/* Button (Only in Management Mode) */}
      {mode === "management" && (
        <View
          style={[
            styles.button,
            styling.buttonType === "outline" && styles.outlineBtn,
            styling.buttonType === "gold" && styles.goldBtn,
            styling.buttonType === "dark" && styles.darkBtn,
          ]}
        >
          <Text
            style={[
              styles.buttonText,
              styling.buttonType === "outline" && styles.outlineText,
            ]}
          >
            Get Started
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const PlanSelection = ({ mode = "onboarding", onComplete }) => {
  const dispatch = useDispatch();
  const { selectedPlans: reduxSelected } = useSelector((state) => state.user);
  const [selected, setSelected] = useState(reduxSelected || []);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      setLoading(true);
      const result = await subscriptionService.getAllPlans();
      // api.js unwraps response.data → result = { success: true, data: [...] }
      const plansArray = Array.isArray(result) ? result : (result?.data ?? []);
      setPlans(plansArray);
    } catch (err) {
      setError("Failed to load plans.");
    } finally {
      setLoading(false);
    }
  };

  const togglePlanSelection = (planName) => {
    if (planName === "Free") {
      setSelected(["Free"]);
      return;
    }

    let newSelected = [...selected];
    if (newSelected.includes("Free")) {
      newSelected = newSelected.filter((p) => p !== "Free");
    }

    if (newSelected.includes(planName)) {
      newSelected = newSelected.filter((p) => p !== planName);
    } else {
      newSelected.push(planName);
    }
    setSelected(newSelected);
  };

  const handleContinue = () => {
    if (selected.length === 0) {
      alert("Please select at least one plan.");
      return;
    }
    dispatch(setSelectedPlans(selected));
    if (onComplete) {
      onComplete();
    } else {
      router.replace("/(main)/Home");
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {mode === "onboarding" && (
          <View style={styles.onboardingHeader}>
            <Text style={styles.onboardingTitle}>Select Your Plans</Text>
            <Text style={styles.onboardingDesc}>Choose one or more plans to get started.</Text>
          </View>
        )}
        
        {console.log("[DEBUG] PlanSelection plans:", plans)}
        {(plans || []).map((plan) => (
          <PricingCard
            key={plan._id}
            plan={plan}
            mode={mode}
            isSelected={selected.includes(plan.name)}
            onSelect={togglePlanSelection}
          />
        ))}

        {mode === "onboarding" && (
          <TouchableOpacity
            style={styles.continueBtn}
            onPress={handleContinue}
            disabled={selected.length === 0}
          >
            <Text style={styles.continueBtnText}>Continue</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scroll: {
    padding: 20,
    gap: 16,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  onboardingHeader: {
    marginBottom: 20,
    alignItems: 'center',
  },
  onboardingTitle: {
    fontSize: 28,
    fontFamily: Fonts.bold,
    color: Colors.neutral.darker,
    marginBottom: 8,
  },
  onboardingDesc: {
    fontSize: 16,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  card: {
    borderRadius: 16,
    padding: 18,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedCard: {
    borderColor: Colors.primary,
  },
  selectionIndicator: {
    position: 'absolute',
    top: 15,
    right: 15,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkIcon: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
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
  continueBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 20,
  },
  continueBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    fontFamily: Fonts.regular,
  },
});

export default PlanSelection;
