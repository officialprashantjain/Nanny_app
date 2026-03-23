import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";

const { width, height } = Dimensions.get("window");

export default function RazorpayMockScreen() {
  const insets = useSafeAreaInsets();
  useEffect(() => {
    // Simulate payment processing
    const timer = setTimeout(() => {
      router.replace("/(main)/tutor/payment_success");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.razorpayText}>Razorpay</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.paymentInfo}>
          <Text style={styles.amountText}>₹17.70</Text>
          <Text style={styles.merchantText}>Hey Shishu Sessions</Text>
        </View>

        <View style={styles.processingWrapper}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.processingText}>Processing your payment...</Text>
        </View>
      </View>
      <View
        style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 24) }]}
      >
        <Text style={styles.secureText}>100% Secure Payments</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  header: {
    height: 60,
    backgroundColor: "#2C3445",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  razorpayText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingTop: 60,
  },
  paymentInfo: {
    alignItems: "center",
    marginBottom: 40,
  },
  amountText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#2C3445",
    marginBottom: 8,
  },
  merchantText: {
    fontSize: 16,
    color: "#6B7280",
  },
  processingWrapper: {
    alignItems: "center",
    gap: 16,
  },
  processingText: {
    fontSize: 16,
    color: "#2C3445",
    fontFamily: Fonts.regular,
  },
  footer: {
    alignItems: "center",
  },
  secureText: {
    fontSize: 12,
    color: "#9CA3AF",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});
