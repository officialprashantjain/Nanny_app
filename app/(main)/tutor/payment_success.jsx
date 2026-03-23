import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { router, useNavigation } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";
import { CommonActions } from "@react-navigation/native";

const { width, height } = Dimensions.get("window");

export default function PaymentSuccessScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const handleBackHome = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "(main)/Home" }],
      }),
    );
  };

  const handleMessageRobert = () => {
    // We want to go to contact_list but also have Home as the base so they can't go back to success
    navigation.dispatch(
      CommonActions.reset({
        index: 1,
        routes: [{ name: "(main)/Home" }, { name: "(main)/tutor/contact_list" }],
      }),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.successIconWrapper}>
          <View style={styles.successIconCircle}>
            <Ionicons name="checkmark-sharp" size={60} color={Colors.white} />
          </View>
        </View>

        <Text style={styles.successTitle}>Payment Successful</Text>
        <Text style={styles.successSubtitle}>
          Congratulations! Your booking for Robet Flex has been Successful.
        </Text>
      </View>

      <View
        style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 24) }]}
      >
        <TouchableOpacity style={styles.backHomeBtn} onPress={handleBackHome}>
          <Text style={styles.backHomeText}>Back to Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.manageOrderBtn}
          onPress={handleMessageRobert}
        >
          <Text style={styles.manageOrderText}>Message Robert</Text>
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
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  successIconWrapper: {
    marginTop: 200, // shifted lower
    marginBottom: 40,
    backgroundColor: Colors.ui.tagBackground,
    padding: 30,
    borderRadius: 100,
  },
  successIconCircle: {
    backgroundColor: Colors.primary,
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 16,
    textAlign: "center",
  },
  successSubtitle: {
    fontSize: 16,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    textAlign: "center",
    lineHeight: 24,
  },
  footer: {
    padding: 24,
    gap: 16,
    flexDirection: "row", // added flexDirection: "row"
  },
  backHomeBtn: {
    flex: 1, // added flex: 1
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    justifyContent: "center",
    alignItems: "center",
  },
  backHomeText: {
    color: Colors.neutral.medium,
    fontSize: 16,
    fontWeight: "700",
    fontFamily: Fonts.regular,
  },
  manageOrderBtn: {
    flex: 1, // added flex: 1
    backgroundColor: Colors.primary,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  manageOrderText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700",
    fontFamily: Fonts.regular,
  },
});
