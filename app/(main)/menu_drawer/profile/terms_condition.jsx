import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image } from "expo-image";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";

const { width } = Dimensions.get("window");

const TermsAndConditions = () => {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Image
            source={require("../../../../assets/svgs/back-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
          <Text style={styles.headerTitle}>Terms & Condition</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.contentCard}>
          <Text style={styles.title}>Terms & Conditions</Text>

          <Text style={styles.sectionTitle}>1. Service Agreement</Text>
          <Text style={styles.bodyText}>
            By using HeyShishu, you agree to abide by the following terms and
            conditions set forth herein.
          </Text>

          <Text style={styles.sectionTitle}>2. Scope of Services</Text>
          <Text style={styles.bodyText}>
            HeyShishu provides educational resources and tools to enhance learning experiences for students and educators. This includes but is not limited to interactive lessons, quizzes, and progress tracking.
          </Text>

          <Text style={styles.sectionTitle}>3. User Limitations</Text>
          <Text style={styles.bodyText}>
            Users are required to create an account to access HeyShishu services. Accurate and complete information must be provided during registration. Users are responsible for maintaining the confidentiality of their account credentials.
          </Text>

          <Text style={styles.sectionTitle}>4. Payment</Text>
          <Text style={styles.bodyText}>
            HeyShishu may require payment. Payment is due at the time of service subscription. We accept credit/debit cards and electronic payments. Subscription fees and any additional charges will be clearly outlined.
          </Text>

          <Text style={styles.sectionTitle}>5. Cancellation Policy</Text>
          <Text style={styles.bodyText}>
            Users may cancel their subscription at any time. Cancellations must be made through the account settings. Refunds will be provided according to our refund policy outlined on our website.
          </Text>

          <Text style={styles.sectionTitle}>6. Liability</Text>
          <Text style={styles.bodyText}>
            All content provided on HeyShishu is for personal and non-commercial use. Users may not distribute, modify, transmit, reuse, or use the content for public or commercial purposes without explicit permission.
          </Text>

          <Text style={styles.sectionTitle}>7. Client Responsibilities</Text>
          <Text style={styles.bodyText}>
            Users are responsible for ensuring that their use of HeyShishu complies with all applicable laws and regulations. Any misuse of the platform, including but not limited to sharing offensive or inappropriate content, will result in the termination of the account.
          </Text>

          <Text style={styles.sectionTitle}>8. Warranty</Text>
          <Text style={styles.bodyText}>
            HeyShishu is committed to protecting user privacy. Personal information collected during registration and usage of the service will be handled according to our Privacy Policy, which can be accessed on our website.
          </Text>

          <Text style={styles.sectionTitle}>9. Indemnification</Text>
          <Text style={styles.bodyText}>
            Users agree to indemnify and hold harmless HeyShishu and its employees from any claims, damages, or liabilities arising from their use of the services provided.
          </Text>

          <Text style={styles.sectionTitle}>10. Modification of Terms</Text>
          <Text style={styles.bodyText}>
            HeyShishu reserves the right to modify or update these terms and conditions at any time. Users will be notified of any changes prior to their enforcement.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  backIcon: {
    width: 20,
    height: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    fontWeight: "700",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  contentCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    marginTop: 10,
  },
  title: {
    fontSize: 20,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    marginTop: 15,
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    lineHeight: 20,
  },
});

export default TermsAndConditions;
