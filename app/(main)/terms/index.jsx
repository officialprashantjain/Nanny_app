import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function TermsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Image
            source={require("../../../assets/icons/left-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms & Conditions</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.innerContent}>
          <Text style={styles.mainTitle}>Terms & Conditions</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Service Agreement</Text>
            <Text style={styles.paragraph}>
              By using HeyShishu, you agree to abide by the following terms and
              conditions outlined herein.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Scope of Services</Text>
            <Text style={styles.paragraph}>
              HeyShishu provides educational resources and tools to enhance
              learning experiences for students and educators. This includes but
              is not limited to interactive lessons, quizzes, and progress
              tracking.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Service Limitations</Text>
            <Text style={styles.paragraph}>
              Users are required to create an account to access HeyShishu
              services. Accurate and complete information must be provided
              during registration. Users are responsible for maintaining the
              confidentiality of their account credentials.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Payment</Text>
            <Text style={styles.paragraph}>
              HeyShishu may require payment. Payment is due at the time of
              service subscription. We accept credit/debit cards and electronic
              payments. Subscription fees and any additional charges will be
              clearly outlined.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Cancellation Policy</Text>
            <Text style={styles.paragraph}>
              Users may cancel their subscription at any time. Cancellations
              must be made through the account settings. Refunds will be
              provided according to our refund policy outlined on our website.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Liability</Text>
            <Text style={styles.paragraph}>
              All content provided on HeyShishu is for personal and
              non-commercial use. Users may not distribute, modify, transmit,
              reuse, or use the content for public or commercial purposes
              without explicit permission.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Client Responsibilities</Text>
            <Text style={styles.paragraph}>
              Users are responsible for ensuring that their use of HeyShishu
              complies with all applicable laws and regulations. Any misuse of
              the platform, including but not limited to sharing offensive or
              inappropriate content, will result in the termination of the
              account.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Warranty</Text>
            <Text style={styles.paragraph}>
              HeyShishu is committed to protecting user privacy. Personal
              information collected during registration and usage of the service
              will be handled according to our Privacy Policy, which can be
              accessed on our website.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Indemnification</Text>
            <Text style={styles.paragraph}>
              Users agree to indemnify and hold harmless HeyShishu and its
              employees from any claims, damages, or liabilities arising from
              their use of the services provided.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Modification of Terms</Text>
            <Text style={styles.paragraph}>
              HeyShishu reserves the right to modify or update these terms and
              conditions at any time. Users will be notified of any changes
              prior to their enforcement.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn} onPress={() => router.back()}>
          <Text style={styles.saveBtnText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF6E6",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    padding: 5,
    marginRight: 10,
    justifyContent: "center",
  },
  backIcon: {
    width: 14,
    height: 14,
    tintColor: colors.description,
  },
  headerTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    color: colors.description,
    flex: 1,
    fontWeight: "bold",
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 120,
  },
  innerContent: {
    width: "100%",
    gap: 24,
  },
  mainTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 25,
    color: "#346960",
    lineHeight: 26,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: colors.description,
    lineHeight: 20,
    fontWeight: "bold",
  },
  paragraph: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#475569",
    lineHeight: 20,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: colors.background,
  },
  saveBtn: {
    backgroundColor: colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 60,
  },
  saveBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
});
