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
import {Image} from "expo-image";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";

const { width } = Dimensions.get("window");

const PrivacyPolicy = () => {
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
          <Text style={styles.headerTitle}>Privacy Policy</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.contentCard}>
          <Text style={styles.title}>Privacy Policy</Text>

          <Text style={styles.sectionTitle}>1. Introduction</Text>
          <Text style={styles.bodyText}>
            HeyShishu ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our education app ("App"). By using the App, you agree to this policy.
          </Text>

          <Text style={styles.sectionTitle}>2. Information We Collect</Text>
          <Text style={styles.bodyText}>
            Personal Information
            such as:
          </Text>
          <Text style={styles.bulletItem}>• Name </Text>
          <Text style={styles.bulletItem}>• Email Address</Text>
          <Text style={styles.bulletItem}>• Phone Number</Text>
          <Text style={styles.bulletItem}>
            • Payment Information (for subscription services)
          </Text>

          <Text style={styles.sectionTitle}>3. Data Usage</Text>
          <Text style={styles.bodyText}>
            The information we collect is used to:
          </Text>
          <Text style={styles.bulletItem}>
            • IP Adresses
          </Text>
          <Text style={styles.bulletItem}>• Browser Type and Versions</Text>
          <Text style={styles.bulletItem}>
            • Pages visited
          </Text>
          <Text style={styles.bulletItem}>
            • Time and dates of visits
          </Text>
          <Text style={styles.bulletItem}>
            • Time spent on pages
          </Text>

          <Text style={styles.sectionTitle}>
            4. Cookies and Tracking Technologies
          </Text>
          <Text style={styles.bodyText}>
            We use cookies and similar technologies to track activity on our App. You can set your browser to refuse cookies, but some App features may not work properly without them.
          </Text>

          <Text style={styles.sectionTitle}>
            5. How We Use Your Information
          </Text>
          <Text style={styles.bodyText}>
            We use your data to improve our services and provide a better
            experience. Your information will never be sold to third parties. We
            may use your data for:
          </Text>
          <Text style={styles.bulletItem}>• Personalized recommendations</Text>
          <Text style={styles.bulletItem}>
            • Service improvement and analytics
          </Text>
          <Text style={styles.bulletItem}>
            • Customer support and communication
          </Text>
          <Text style={styles.bulletItem}>• Security and fraud prevention</Text>

          <Text style={styles.sectionTitle}>6. Sharing Your Information</Text>
          <Text style={styles.bodyText}>
            We may share your information with trusted third-party service
            providers who assist us in operating our platform, conducting our
            business, or serving our users. These providers are bound by
            confidentiality agreements.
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
    marginBottom: 10,
  },
  bulletItem: {
    fontSize: 14,
    color: Colors.neutral.medium,
    lineHeight: 20,
    marginLeft: 10,
    marginBottom: 5,
  },
});

export default PrivacyPolicy;
