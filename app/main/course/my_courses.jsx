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
import { Image } from "expo-image";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";

const { width } = Dimensions.get("window");

const MY_COURSES = [
  {
    id: "1",
    title: "Cognitive Development",
    description: "Enhance your child's thinking and problem-solving skills.",
    rating: 4.8,
  },
  {
    id: "2",
    title: "Emotional Intelligence",
    description: "Help your child understand and manage their emotions effectively.",
    rating: 4.9,
  },
  {
    id: "3",
    title: "Social Skills Building",
    description: "Develop foundational communication and relationship skills.",
    rating: 4.7,
  },
  {
    id: "4",
    title: "Early Literacy",
    description: "Introduction to reading and writing for young learners.",
    rating: 4.8,
  },
  {
    id: "5",
    title: "Logical Reasoning",
    description: "Fun activities to boost critical thinking and logic.",
    rating: 4.6,
  },
];

const StarRating = ({ rating = 4.8 }) => {
  const stars = [1, 2, 3, 4, 5];
  return (
    <View style={ratingStyles.root}>
      {stars.map((s) => (
        <Ionicons
          key={s}
          name={s <= Math.floor(rating) ? "star" : "star-outline"}
          size={12}
          color="#F59E0B"
        />
      ))}
      <Text style={ratingStyles.ratingText}>{rating}</Text>
      <Text style={ratingStyles.countText}>(2.1K)</Text>
    </View>
  );
};

const ratingStyles = StyleSheet.create({
  root: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#1A1A1A",
    marginLeft: 3,
    fontFamily: Fonts.regular,
  },
  countText: {
    fontSize: 10,
    color: "#6B7280",
    fontFamily: Fonts.regular,
  },
});

const MyCourseCard = ({ item }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push("/main/course/detail")}
    >
      {/* Course Image */}
      <Image
        source={require("../../../assets/svgs/cognitive.svg")}
        style={styles.courseImage}
        contentFit="cover"
      />

      {/* Course Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.cardDescription} numberOfLines={2}>
          {item.description}
        </Text>

        <StarRating rating={item.rating} />

        {/* Bottom row */}
        <View style={styles.bottomRow}>
          <View style={styles.recommendedBadge}>
            <Text style={styles.recommendedText}>Recommended</Text>
          </View>
          <View style={styles.startBtn}>
            <Text style={styles.startBtnText}>Start</Text>
            <Ionicons name="arrow-forward" size={13} color={Colors.primary} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function MyCoursesScreen() {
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
          <Text style={styles.backText}>My Courses</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.screenTitle}>My Courses</Text>
        <View style={styles.listContainer}>
          {MY_COURSES.map((item) => (
            <MyCourseCard key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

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
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  backIcon: {
    width: 20,
    height: 20,
  },
  backText: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 30,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 20,
  },
  listContainer: {
    gap: 16, // Space between cards
  },
  card: {
    width: "100%", // Take full width
    borderRadius: 14,
    backgroundColor: "#FFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  courseImage: {
    width: "100%",
    height: 150, // Slightly taller for vertical layout
    backgroundColor: "#E8F4F1",
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  infoContainer: {
    padding: 12,
    gap: 6,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1A1A1A",
    fontFamily: Fonts.regular,
  },
  cardDescription: {
    fontSize: 12,
    color: "#6B7280",
    lineHeight: 16,
    fontFamily: Fonts.regular,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },
  recommendedBadge: {
    backgroundColor: "#E8F4F1",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  recommendedText: {
    fontSize: 10,
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
  startBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  startBtnText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
});
