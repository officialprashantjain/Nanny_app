import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Dimensions,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

const { width } = Dimensions.get("window");

export default function CheckoutScreen() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("card"); // 'card' or 'paypal'
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("8/24");
  const [cvv, setCvv] = useState("•••");

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.headerSafeArea}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Image
              source={require("../../../assets/icons/left-arrow.svg")}
              style={styles.backIcon}
              tintColor={colors.description}
              contentFit="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Checkout</Text>
        </View>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.paymentCard}>
          {/* Payment Methods */}
          <View style={styles.methodsRow}>
            <TouchableOpacity
              style={[
                styles.methodItem,
                paymentMethod === "card" && styles.activeMethod,
              ]}
              onPress={() => setPaymentMethod("card")}
            >
              <View style={styles.radioRow}>
                <View
                  style={[
                    styles.radio,
                    paymentMethod === "card" && styles.radioActive,
                  ]}
                >
                  {paymentMethod === "card" && (
                    <View style={styles.radioInner} />
                  )}
                </View>
                <Image
                  source={require("../../../assets/icons/Card.svg")}
                  style={styles.paymentIcon}
                  contentFit="contain"
                />
                <Text style={styles.methodText}>Credit/Debit Card</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.methodItem,
                paymentMethod === "paypal" && styles.activeMethod,
              ]}
              onPress={() => setPaymentMethod("paypal")}
            >
              <View style={styles.radioRow}>
                <View
                  style={[
                    styles.radio,
                    paymentMethod === "paypal" && styles.radioActive,
                  ]}
                >
                  {paymentMethod === "paypal" && (
                    <View style={styles.radioInner} />
                  )}
                </View>
                <Image
                  source={require("../../../assets/icons/Paypal Logo.svg")}
                  style={styles.paymentIcon}
                  contentFit="contain"
                />
                <Text style={styles.methodText}>Paypal</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Card Inputs */}
          {paymentMethod === "card" && (
            <View style={styles.inputsSection}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Card Number</Text>
                <View style={styles.inputWrapper}>
                  <Image
                    source={require("../../../assets/icons/Card.svg")}
                    style={styles.smallCardIcon}
                    tintColor="#64748B"
                  />
                  <TextInput
                    style={styles.input}
                    value={cardNumber}
                    onChangeText={setCardNumber}
                    placeholder="Card number"
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={styles.label}>Expiry Date</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.input}
                      value={expiryDate}
                      onChangeText={setExpiryDate}
                      placeholder="8/24"
                    />
                  </View>
                </View>

                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={styles.label}>CVV/CVC</Text>
                  <View style={styles.inputWrapper}>
                    <Image
                      source={require("../../../assets/icons/lock.svg")}
                      style={styles.smallLockIcon}
                      tintColor="#666666"
                    />
                    <TextInput
                      style={styles.input}
                      value={cvv}
                      onChangeText={setCvv}
                      placeholder="•••"
                      keyboardType="numeric"
                      secureTextEntry
                    />
                  </View>
                </View>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Footer Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => router.push("/(main)/tutor/congrats")}
        >
          <Text style={styles.checkoutBtnText}>Check Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF6E6",
  },
  headerSafeArea: {
    backgroundColor: "#FFF6E6",
    zIndex: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  backButton: {
    padding: 5,
    marginRight: 12,
  },
  backIcon: {
    width: 14,
    height: 14,
  },
  headerTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    fontWeight: "bold",
    color: colors.description,
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  paymentCard: {
    backgroundColor: "rgba(255, 255, 255, 0)",
    paddingVertical: 16,
  },
  methodsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  methodItem: {
    flex: 1,
    padding: 8,
    borderRadius: 10,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#666666",
    justifyContent: "center",
  },
  activeMethod: {
    borderColor: "#346960",
    shadowColor: "rgba(159, 84, 248, 0.1)",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 4,
  },
  radioRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#666666",
    justifyContent: "center",
    alignItems: "center",
  },
  radioActive: {
    borderColor: "#346960",
    backgroundColor: "#F2E8FF",
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#346960",
  },
  paymentIcon: {
    width: 24,
    height: 24,
  },
  methodText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#334155",
    flexShrink: 1,
  },
  inputsSection: {
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#0F172A",
  },
  inputWrapper: {
    backgroundColor: colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#666666",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    height: 48,
    shadowColor: "rgba(52, 64, 84, 0.08)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  input: {
    flex: 1,
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#0F172A",
  },
  smallCardIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  smallLockIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: colors.background,
  },
  checkoutBtn: {
    backgroundColor: colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 60,
    shadowColor: "rgba(0, 0, 0, 0.16)",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  checkoutBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
});
