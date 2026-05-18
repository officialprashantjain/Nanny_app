import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

const { width } = Dimensions.get("window");

export default function OrderDetailsScreen() {
  const router = useRouter();

  const pricingData = {
    sessionType: "1 Hour Online Session",
    subtotal: 30,
    discount: 3,
    gstRate: 9,
    gstAmount: 2.43,
    total: 29.43,
  };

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
          <Text style={styles.headerTitle}>Order Details</Text>
        </View>
      </SafeAreaView>

      <View style={styles.content}>
        <View style={styles.priceCard}>
          <View style={styles.row}>
            <Text style={styles.label}>{pricingData.sessionType}</Text>
            <Text style={styles.value}>₹{pricingData.subtotal}</Text>
          </View>

          <View style={styles.separator} />

          <View style={styles.breakdown}>
            <View style={styles.row}>
              <Text style={styles.label}>Subtotal</Text>
              <Text style={styles.value}>₹{pricingData.subtotal}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Discount</Text>
              <Text style={styles.value}>-₹{pricingData.discount}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>GST</Text>
              <Text style={styles.value}>
                (+{pricingData.gstRate}%) ₹{pricingData.gstAmount}
              </Text>
            </View>
          </View>

          <View style={styles.separator} />

          <View style={styles.row}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{pricingData.total}</Text>
          </View>
        </View>
      </View>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.cartBtn} onPress={() => {}}>
            <Text style={styles.cartBtnText}>Add to Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.purchaseBtn}
            onPress={() => router.push("/(main)/tutor/checkout")}
          >
            <Text style={styles.purchaseBtnText}>Purchase Now</Text>
          </TouchableOpacity>
        </View>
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
  priceCard: {
    backgroundColor: "rgba(255, 255, 255, 0)",
    borderRadius: 14,
    paddingVertical: 16,
    shadowColor: "rgba(52, 64, 84, 0.08)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  label: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
    lineHeight: 20,
  },
  value: {
    fontFamily: "Abel",
    fontSize: 14,
    color: "#0F172A",
    lineHeight: 20,
    textAlign: "right",
  },
  separator: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 16,
  },
  breakdown: {
    gap: 12,
  },
  totalLabel: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
    lineHeight: 20,
  },
  totalValue: {
    fontFamily: "Actor",
    fontSize: 18,
    color: "#0F172A",
    lineHeight: 26,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: colors.background,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 60,
  },
  cartBtn: {
    flex: 1,
    backgroundColor: colors.white,
    paddingVertical: 18,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#346960",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "rgba(52, 64, 84, 0.08)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  cartBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: "#475569",
    fontWeight: "bold",
  },
  purchaseBtn: {
    flex: 1,
    backgroundColor: colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "rgba(0, 0, 0, 0.16)",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  purchaseBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
});
