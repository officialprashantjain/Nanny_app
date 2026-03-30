import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Dimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";
import { bookSession } from "../../../src/services/counselorService";
import { ActivityIndicator, Alert } from "react-native";

const { width } = Dimensions.get("window");

export default function PaymentScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  const [activeTab, setActiveTab] = useState("card");
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    try {
      setLoading(true);
      const [startTime, endTime] = params.selectedSlot.split(" - ");
      await bookSession({
        counselorId: params.counselorId,
        sessionDate: params.selectedDate,
        startTime,
        endTime,
        notes: params.childInfo,
      });
      router.replace("/(main)/tutor/payment_success");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Image
            source={require("../../../assets/svgs/back-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
          <Text style={styles.headerTitle}>Checkout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Payment Methods */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "card" && styles.activeTab]}
            onPress={() => setActiveTab("card")}
          >
            <Ionicons
              name="card-outline"
              size={20}
              color={
                activeTab === "card" ? Colors.primary : Colors.neutral.medium
              }
            />
            <Text
              style={[
                styles.tabText,
                activeTab === "card" && styles.activeTabText,
              ]}
            >
              Credit/Debit Card
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "upi" && styles.activeTab]}
            onPress={() => setActiveTab("upi")}
          >
            <Ionicons
              name="wallet-outline"
              size={20}
              color={
                activeTab === "upi" ? Colors.primary : Colors.neutral.medium
              }
            />
            <Text
              style={[
                styles.tabText,
                activeTab === "upi" && styles.activeTabText,
              ]}
            >
              UPI
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === "card" ? (
          <View style={styles.cardForm}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Card Number</Text>
              <TextInput
                style={styles.textInput}
                placeholder="1234 5678 1234 5678"
                placeholderTextColor={Colors.neutral.light}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputLabel}>Expiry Date</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="MM/YY"
                  placeholderTextColor={Colors.neutral.light}
                  keyboardType="numeric"
                />
              </View>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputLabel}>CVV</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="123"
                  placeholderTextColor={Colors.neutral.light}
                  keyboardType="numeric"
                  secureTextEntry
                />
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.upiForm}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>UPI ID</Text>
              <TextInput
                style={styles.textInput}
                placeholder="example@upi"
                placeholderTextColor={Colors.neutral.light}
                autoCapitalize="none"
              />
            </View>
          </View>
        )}
      </ScrollView>

      {/* Footer */}
      <View
        style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 24) }]}
      >
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={handleCheckout}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={Colors.white} />
          ) : (
            <Text style={styles.checkoutText}>Check Out</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.lighter,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  backIcon: {
    width: 20,
    height: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: Colors.neutral.lighter,
    borderRadius: 16,
    padding: 4,
    marginBottom: 32,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 48,
    borderRadius: 12,
    gap: 8,
  },
  activeTab: {
    backgroundColor: Colors.white,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  activeTabText: {
    color: Colors.primary,
    fontWeight: "700",
  },
  cardForm: {
    gap: 20,
  },
  upiForm: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  textInput: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 54,
    fontSize: 14,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  row: {
    flexDirection: "row",
    gap: 16,
  },
  footer: {
    padding: 24,
  },
  checkoutBtn: {
    backgroundColor: Colors.primary,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  checkoutText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700",
    fontFamily: Fonts.regular,
  },
});
