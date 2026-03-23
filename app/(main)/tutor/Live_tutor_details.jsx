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
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const TUTORS = [
  {
    id: "1",
    name: "Robert Fox",
    role: "Child Psychologist",
    university: "University of Oxford",
    rating: 4.5,
    reviews: 320,
    price: 30,
    image: require("../../../assets/svgs/expert.svg"),
  },
  {
    id: "2",
    name: "Esther Howard",
    role: "Learning Specialist",
    university: "University of Oxford",
    rating: 4.5,
    reviews: 320,
    price: 25,
    image: require("../../../assets/svgs/expert.svg"),
  },
  {
    id: "3",
    name: "Guy Hawkins",
    role: "Behavioral therapist",
    university: "Stanford University",
    rating: 4.5,
    reviews: 320,
    price: 24,
    image: require("../../../assets/svgs/expert.svg"),
  },
  {
    id: "4",
    name: "Darrel Steward",
    role: "Child Psychologist",
    university: "Stanford University",
    rating: 4.5,
    reviews: 320,
    price: 27,
    image: require("../../../assets/svgs/expert.svg"),
  },
  {
    id: "5",
    name: "Guy Hawkins",
    role: "Behavioral therapist",
    university: "Stanford University",
    rating: 4.5,
    reviews: 320,
    price: 24,
    image: require("../../../assets/svgs/expert.svg"),
  },
];

export default function LiveTutorDetailsScreen() {
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header with Gradient */}
        <LinearGradient
          colors={["#7DABA0", "#3E8E7E"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <SafeAreaView edges={["top"]}>
            <TouchableOpacity
              onPress={() => router.push("/(main)/Home")}
              style={styles.backBtn}
            >
              <Image
                source={require("../../../assets/svgs/white-back-button.svg")}
                style={styles.backIcon}
                contentFit="contain"
              />
              <Text style={styles.headerTitle}>Focus & Attention Support</Text>
            </TouchableOpacity>
          </SafeAreaView>

          {/* Hero Banner Section (now inside the gradient so it shares the background smoothly before overflowing) */}
          <View style={styles.heroBg}>
            <View style={styles.headerImageContainer}>
              <Image
                source={require("../../../assets/svgs/banner.svg")}
                style={styles.heroImage}
                contentFit="cover"
              />
            </View>
          </View>
        </LinearGradient>

        <View style={styles.contentWrapper}>
          {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.pageTitle}>Focus & Attention Support</Text>
          <Text style={styles.pageDescription}>
            This session helps children who struggle with staying focused,
            completing tasks, or managing distractions. Parents also receive
            guidance to support progress at home.
          </Text>
        </View>

        {/* Tutors Section */}
        <View style={styles.tutorsHeader}>
          <Text style={styles.tutorsCount}>5 Available Tutors</Text>
        </View>

        {TUTORS.map((tutor) => (
          <TouchableOpacity
            key={tutor.id}
            style={styles.tutorCard}
            onPress={() => router.push("/(main)/tutor/tutor_courses")}
          >
            <View style={styles.tutorImageContainer}>
              <Image
                source={tutor.image}
                style={styles.tutorImage}
                contentFit="cover"
              />
            </View>
            <View style={styles.tutorInfo}>
              <View style={styles.tutorHeaderRow}>
                <Text style={styles.tutorName}>{tutor.name}</Text>
                <Text style={styles.tutorPrice}>
                  <Text style={styles.priceValue}>₹{tutor.price}</Text>/ hr
                </Text>
              </View>
              <Text style={styles.tutorRole}>{tutor.role}</Text>

              <View style={styles.ratingRow}>
                <View style={styles.stars}>
                  <Ionicons name="star" size={14} color={Colors.ui.star} />
                  <Text style={styles.ratingText}>
                    {tutor.rating} ({tutor.reviews})
                  </Text>
                </View>
              </View>

              <Text style={styles.tutorUniversity}>{tutor.university}</Text>
            </View>
          </TouchableOpacity>
        ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    paddingBottom: 20, // Revert padding since overlap goes out of LinearGradient naturally
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 10,
  },
  backIcon: {
    width: 16,
    height: 16,
  },
  headerTitle: {
    fontSize: 18,
    color: Colors.white,
    fontFamily: Fonts.regular,
    fontWeight: "700",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  heroBg: {
    width: width,
    alignItems: "center",
    zIndex: 10,
    paddingBottom: 0, // No extra bottom padding inside gradient here
  },
  headerImageContainer: {
    width: width * 0.9,
    height: 200,
    backgroundColor: Colors.white,
    borderRadius: 12,
    marginBottom: -80, // Negative margin bottom means it hangs outside the LinearGradient into the wrapper below
    padding: 10,
    zIndex: 11,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  heroImage: {
    width: "100%",
    height: "100%",
    borderRadius: 18,
  },
  contentWrapper: {
    backgroundColor: Colors.white,
    flex: 1,
    paddingTop: 100, // Space for the overflowed banner above
    zIndex: 1,
  },
  infoSection: {
    padding: 20,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 30,
  },
  pageDescription: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 20,
  },
  tutorsHeader: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  tutorsCount: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  tutorCard: {
    flexDirection: "row",
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 16,
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
  },
  tutorImageContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: "hidden",
    backgroundColor: Colors.neutral.light,
  },
  tutorImage: {
    width: "100%",
    height: "100%",
  },
  tutorInfo: {
    flex: 1,
    marginLeft: 12,
  },
  tutorHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 2,
  },
  tutorName: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  tutorPrice: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  priceValue: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.neutral.darker,
  },
  tutorRole: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  stars: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    gap: 4,
  },
  ratingText: {
    fontSize: 11,
    color: Colors.ui.star,
    fontWeight: "700",
    fontFamily: Fonts.regular,
  },
  tutorUniversity: {
    fontSize: 12,
    color: Colors.neutral.light, // Made lighter to match screenshot university text
    fontFamily: Fonts.regular,
  },
});
