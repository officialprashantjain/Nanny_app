import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../../constants/color";
import { fonts } from "../../../../constants/font";

export default function BookingsIndexScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.viewContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitleMain}>Bookings</Text>
        </View>

        {/* Content Scroll */}
        <ScrollView
          contentContainerStyle={styles.categoryScroll}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.categoryHeroTitle}>My Bookings</Text>
          <Text style={styles.categoryHeroSubtitle}>
            Choose booking category to view schedules and manage sessions.
          </Text>

          {/* Tutor Booking Card */}
          <TouchableOpacity
            style={[styles.categoryCard, { borderColor: "#E2E8F0" }]}
            onPress={() => router.push("/(main)/booking/tutors")}
          >
            <View
              style={[
                styles.categoryCardIconBox,
                { backgroundColor: "#F3E8FF" },
              ]}
            >
              <Image
                source={require("../../../../assets/icons/terms-condition.svg")}
                style={styles.categoryCardIcon}
                tintColor="#9333EA"
              />
            </View>
            <View style={styles.categoryCardMeta}>
              <Text style={styles.categoryCardTitle}>Tutor Sessions</Text>
              <Text style={styles.categoryCardDesc}>
                View active homework sessions study support, and chat options
                with expert instructors.
              </Text>
            </View>
            <Image
              source={require("../../../../assets/icons/arrow-black.svg")}
              style={styles.categoryArrow}
            />
          </TouchableOpacity>

          {/* Nanny Booking Card */}
          <TouchableOpacity
            style={[styles.categoryCard, { borderColor: "#E2E8F0" }]}
            onPress={() => router.push("/(main)/booking/nannies")}
          >
            <View
              style={[
                styles.categoryCardIconBox,
                { backgroundColor: "#FEE2E2" },
              ]}
            >
              <Image
                source={require("../../../../assets/icons/support.svg")}
                style={styles.categoryCardIcon}
                tintColor="#EF4444"
              />
            </View>
            <View style={styles.categoryCardMeta}>
              <Text style={styles.categoryCardTitle}>Nanny Care</Text>
              <Text style={styles.categoryCardDesc}>
                Monitor active baby care schedules, medication records, and
                check-in timelines.
              </Text>
            </View>
            <Image
              source={require("../../../../assets/icons/arrow-black.svg")}
              style={styles.categoryArrow}
            />
          </TouchableOpacity>

          {/* Pediatrician Booking Card */}
          <TouchableOpacity
            style={[styles.categoryCard, { borderColor: "#E2E8F0" }]}
            onPress={() => router.push("/(main)/booking/tutors")}
          >
            <View
              style={[
                styles.categoryCardIconBox,
                { backgroundColor: "#DCFCE7" },
              ]}
            >
              <Image
                source={require("../../../../assets/icons/support.svg")}
                style={styles.categoryCardIcon}
                tintColor="#16A34A"
              />
            </View>
            <View style={styles.categoryCardMeta}>
              <Text style={styles.categoryCardTitle}>Pediatrician</Text>
              <Text style={styles.categoryCardDesc}>
                Consult certified pediatricians for regular health checkups, nutritional advice, and medical guidance.
              </Text>
            </View>
            <Image
              source={require("../../../../assets/icons/arrow-black.svg")}
              style={styles.categoryArrow}
            />
          </TouchableOpacity>

          {/* Psychologist Booking Card */}
          <TouchableOpacity
            style={[styles.categoryCard, { borderColor: "#E2E8F0" }]}
            onPress={() => router.push("/(main)/booking/tutors")}
          >
            <View
              style={[
                styles.categoryCardIconBox,
                { backgroundColor: "#DBEAFE" },
              ]}
            >
              <Image
                source={require("../../../../assets/icons/support.svg")}
                style={styles.categoryCardIcon}
                tintColor="#2563EB"
              />
            </View>
            <View style={styles.categoryCardMeta}>
              <Text style={styles.categoryCardTitle}>Psychologist</Text>
              <Text style={styles.categoryCardDesc}>
                Access child behavior specialists and therapists for emotional wellness and developmental assessments.
              </Text>
            </View>
            <Image
              source={require("../../../../assets/icons/arrow-black.svg")}
              style={styles.categoryArrow}
            />
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF6E6",
  },
  viewContainer: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE7D4",
  },
  headerTitleMain: {
    fontFamily: fonts.rubik,
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
  },
  categoryScroll: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  categoryHeroTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 24,
    color: "#346960",
    marginBottom: 8,
  },
  categoryHeroSubtitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#666666",
    lineHeight: 22,
    marginBottom: 32,
  },
  categoryCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "rgba(52, 64, 84, 0.05)",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryCardIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  categoryCardIcon: {
    width: 20,
    height: 20,
  },
  categoryCardMeta: {
    flex: 1,
  },
  categoryCardTitle: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 4,
  },
  categoryCardDesc: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
    lineHeight: 18,
  },
  categoryArrow: {
    width: 12,
    height: 12,
    // transform: [{ rotate: "180deg" }],
    tintColor: "#64748B",
    marginLeft: 12,
  },
});
