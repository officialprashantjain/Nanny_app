import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {Image} from "expo-image";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";

const REVIEWS = [
  {
    id: "1",
    course: "Music Theory",
    rating: 4.5,
    text: "Arin McCoy is an exceptional tutor. He is patient and professional, made learning enjoyable and productive. He provided real-time feedback that greatly enhanced my understanding of music theory. Highly recommended!",
    date: "24 Aug 2023",
  },
  {
    id: "2",
    course: "Introduction to Photography and Editing",
    rating: 4.5,
    text: "The Introduction to Photography and Editing course was fantastic! It covered everything from basic camera settings to advanced editing techniques. Perfect for beginners and seasoned photographers alike.",
    date: "24 Aug 2023",
  },
  {
    id: "3",
    course: "Artificial Intelligence with Python",
    rating: 4.5,
    text: "The course on Artificial Intelligence with Python was good, but I feel it could have gone deeper into some of the advanced topics. The hands-on projects were helpful.",
    date: "24 Aug 2023",
  },
];

function RatingReviewScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Image
            source={require("../../../assets/svgs/back-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
          <Text style={styles.headerTitle}>Rating & Reviews</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {REVIEWS.map((item) => (
          <View key={item.id} style={styles.reviewCard}>
            <View style={styles.cardHeader}>
              <View style={styles.labelContainer}>
                <Text style={styles.youRatedLabel}>You Rated</Text>
              </View>
              <TouchableOpacity>
                <Ionicons
                  name="ellipsis-vertical"
                  size={20}
                  color={Colors.neutral.medium}
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.courseName}>{item.course}</Text>

            <View style={styles.ratingRow}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Ionicons
                  key={s}
                  name={s <= Math.floor(item.rating) ? "star" : "star-half"}
                  size={16}
                  color="#F59E0B"
                />
              ))}
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>

            <Text style={styles.reviewValue}>{item.text}</Text>

            <Text style={styles.dateText}>{item.date}</Text>
          </View>
        ))}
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
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  backIcon: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    fontWeight: "700",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  reviewCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#F3F4F6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  labelContainer: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  youRatedLabel: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  courseName: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 12,
  },
  ratingText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    marginLeft: 4,
  },
  reviewValue: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 12,
  },
  dateText: {
    fontSize: 12,
    color: Colors.neutral.light,
    fontFamily: Fonts.regular,
  },
});

export default RatingReviewScreen;
