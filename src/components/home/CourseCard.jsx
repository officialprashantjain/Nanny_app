import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../constants/colors";
import { Fonts } from "../../constants/fonts";
import { S3_BASE_URL } from "../../constants/config";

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
  let thumbnail = item.thumbnail;

  if (thumbnail && !thumbnail.startsWith('http')) {
    thumbnail = `${S3_BASE_URL}${thumbnail}`;
  }

  return (
    <View style={styles.card}>
      {/* Course Image */}
      <View style={styles.imageWrapper}>
        {thumbnail ? (
          <Image
            source={{ uri: thumbnail }}
            style={styles.courseImage}
            contentFit="cover"
          />
        ) : (
          <View style={[styles.courseImage, { justifyContent: 'center', alignItems: 'center' }]}>
            <Ionicons name="book-outline" size={40} color={Colors.primary} />
          </View>
        )}
        
        {/* Plan Pills */}
        <View style={styles.pillContainer}>
          {(item.accessControl?.allowedPlans || []).map((plan) => {
            const planName = plan.name || plan;
            if (planName.toLowerCase() === 'free') return null;
            return (
              <View 
                key={planName} 
                style={[
                  styles.planPill, 
                  planName.toLowerCase() === 'premium' ? styles.premiumPill : styles.proPill
                ]}
              >
                <Text style={styles.pillText}>{planName}</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Course Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.subtitle || item.description}
        </Text>

        <StarRating rating={item.rating ?? 0} />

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
    marginBottom: 5, 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    overflow: 'hidden',
  },
  imageWrapper: {
    position: 'relative',
    width: '100%',
    height: 130,
  },
  courseImage: {
    width: "100%",
    height: "100%",
    backgroundColor: "#E8F4F1",
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  pillContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    gap: 4,
  },
  planPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  proPill: {
    backgroundColor: '#E3F2FD',
    borderColor: '#2196F3',
  },
  premiumPill: {
    backgroundColor: '#FFF8E1',
    borderColor: '#FFC107',
  },
  pillText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#333',
    fontFamily: Fonts.regular,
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
