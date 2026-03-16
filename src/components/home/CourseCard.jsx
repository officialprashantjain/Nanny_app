import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../constants/colors";
import { Fonts } from "../../constants/fonts";

const StarRating = ({ rating = 4.8 }) => {
  const stars = [1, 2, 3, 4, 5];
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 2 }}>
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

const CourseCard = ({ item }) => {
  return (
    <View style={styles.card}>
      {/* Course Image */}
      <Image
        source={require("../../../assets/svgs/cognitive.svg")}
        style={styles.courseImage}
        contentFit="cover"
      />

      {/* Course Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        <StarRating rating={item.rating} />

        {/* Bottom row */}
        <View style={styles.bottomRow}>
          <View style={styles.recommendedBadge}>
            <Text style={styles.recommendedText}>Recommended</Text>
          </View>
          <TouchableOpacity style={styles.startBtn}>
            <Text style={styles.startBtnText}>Start</Text>
            <Ionicons name="arrow-forward" size={13} color={Colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 220,
    borderRadius: 14,
    backgroundColor: "#FFF",
    marginRight: 14,
    marginBottom: 5, // added to give room for shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  courseImage: {
    width: "100%",
    height: 130,
    backgroundColor: "#E8F4F1",
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  infoContainer: {
    padding: 10,
    gap: 5,
  },
  title: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1A1A1A",
    fontFamily: Fonts.regular,
  },
  description: {
    fontSize: 11,
    color: "#6B7280",
    lineHeight: 15,
    fontFamily: Fonts.regular,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  recommendedBadge: {
    backgroundColor: "#E8F4F1",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 3,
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
    fontSize: 11,
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
});

export default CourseCard;
