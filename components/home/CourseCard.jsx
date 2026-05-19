import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { CustomImage as Image } from "../CustomImage";
import { colors } from "../../constants/color";
import { fonts } from "../../constants/font";

export function CourseCard({ title, description, reviews, rating, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Image
        source={require("../../assets/icons/course-image.svg")}
        style={styles.image}
        contentFit="cover"
      />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {description}
        </Text>

        <View style={styles.reviewRow}>
          <Image
            source={require("../../assets/icons/review-star.svg")}
            style={styles.starIcon}
            contentFit="contain"
          />
          <Text style={styles.reviewText}>
            {rating} ({reviews} Reviews)
          </Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.recomContainer}>
            <Text style={styles.recomText}>Recommended</Text>
          </View>
          <TouchableOpacity style={styles.startButton} onPress={onPress}>
            <Text style={styles.startText}>Start</Text>
            <Image
              source={require("../../assets/icons/start-arrow.svg")}
              style={styles.arrowIcon}
              contentFit="contain"
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 250,
    backgroundColor: colors.white,
    borderRadius: 20,
    marginRight: 15,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: 125,
  },
  content: {
    padding: 12,
  },
  title: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    marginBottom: 4,
    fontWeight: "bold",
  },
  description: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    opacity: 0.7,
    marginBottom: 8,
  },
  reviewRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  starIcon: {
    width: 14,
    height: 14,
    marginRight: 4,
  },
  reviewText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  recomContainer: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  recomText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: colors.primary,
    fontWeight: "bold",
  },
  startButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
  },
  startText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: colors.primary,
    marginRight: 4,
    fontWeight: "bold",
  },
  arrowIcon: {
    width: 14,
    height: 14,
  },
});
