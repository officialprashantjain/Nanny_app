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
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

const { width } = Dimensions.get("window");

export default function TutorProfileScreen() {
  const router = useRouter();
  const { name, title, price, rating, reviews } = useLocalSearchParams();

  const education = [
    {
      id: "1",
      major: "Engineering",
      university: "University of Oxford",
      period: "2020 - 2024",
      icon: require("../../../assets/icons/engineering.svg"),
      bgColor: "#F3E8FF",
      tintColor: "#A855F7",
    },
    {
      id: "2",
      major: "SSC",
      university: "Hobbiton High School",
      period: "2019",
      icon: require("../../../assets/icons/ssc.svg"),
      bgColor: "#DBEAFE",
      tintColor: "#3B82F6",
    },
  ];

  const reviewsList = [
    {
      id: "1",
      name: "Naomi Klein",
      date: "16 Feb 2026",
      rating: 5,
      comment: "Dr. Fox helped my child feel confident again.”",
    },
    {
      id: "2",
      name: "Muhammad Shahin",
      date: "16 Feb 2026",
      rating: 5,
      comment:
        '"Robert Fox\'s teaching is outstanding. He makes learning complex topics simple and enjoyable."',
    },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#346960", "#062C26"]}
        style={styles.gradientHeader}
      />

      <SafeAreaView edges={["top"]} style={styles.headerSafeArea}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Image
              source={require("../../../assets/icons/backbutton-white.svg")}
              style={styles.backIcon}
              tintColor={colors.white}
              contentFit="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{name || "Robert Fox"}</Text>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.card}>
          <View style={styles.profileHeader}>
            <View style={styles.profileInfoRow}>
              <View style={styles.avatarContainer}>
                <Image
                  source={require("../../../assets/icons/expert-image.svg")}
                  style={styles.avatar}
                  contentFit="cover"
                />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.tutorName}>{name || "Robert Fox"}</Text>
                <Text style={styles.tutorTitle}>
                  {title || "Child Psychologist"}
                </Text>

                <View style={styles.ratingBadge}>
                  <View style={styles.ratingRow}>
                    <Image
                      source={require("../../../assets/icons/review-star.svg")}
                      style={styles.starIcon}
                      tintColor="#FF73A7"
                    />
                    <Text style={styles.ratingText}>
                      {rating || "4.5"}{" "}
                      <Text style={styles.reviewsText}>
                        ({reviews || "39"})
                      </Text>
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.priceRow}>
              <Text style={styles.currentPrice}>{price || "₹30/hr"}</Text>
              <Text style={styles.oldPrice}>₹36</Text>
            </View>
          </View>

          <View style={styles.separator} />

          <Text style={styles.bioText}>
            I help children manage anxiety, improve focus, and build emotional
            confidence. I’ve worked with families for over 12 years.
          </Text>
        </View>
        <View style={styles.card}>
          {education.map((item, index) => (
            <View key={item.id}>
              <View style={styles.educationItem}>
                <View style={styles.educationLeft}>
                  <View
                    style={[styles.iconBox, { backgroundColor: item.bgColor }]}
                  >
                    <Image
                      source={item.icon}
                      style={styles.eduIcon}
                      tintColor={item.tintColor}
                      contentFit="contain"
                    />
                  </View>
                  <View>
                    <Text style={styles.majorText}>{item.major}</Text>
                    <Text style={styles.universityText}>{item.university}</Text>
                  </View>
                </View>
                <Text style={styles.periodText}>{item.period}</Text>
              </View>
              {index < education.length - 1 && (
                <View style={styles.separator} />
              )}
            </View>
          ))}
        </View>

        <View style={styles.card}>
          {reviewsList.map((review, index) => (
            <View
              key={review.id}
              style={[
                styles.reviewItem,
                index === 0 && styles.reviewItemBorder,
              ]}
            >
              <View style={styles.reviewHeader}>
                <View style={styles.reviewAvatar}>
                  <Image
                    source={require("../../../assets/icons/user.svg")}
                    style={styles.avatarIcon}
                    tintColor="#94A3B8"
                  />
                </View>
                <View style={styles.reviewTextDetails}>
                  <Text style={styles.reviewerName}>{review.name}</Text>
                  <View style={styles.ratingDateRow}>
                    <View style={styles.starsRow}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Image
                          key={s}
                          source={require("../../../assets/icons/review-star.svg")}
                          style={styles.tinyStar}
                          tintColor="#FB923C"
                        />
                      ))}
                    </View>
                    <Text style={styles.reviewDate}>{review.date}</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.reviewComment}>{review.comment}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.bookBtn}
          onPress={() => router.push("/(main)/tutor/schedule")}
        >
          <Text style={styles.bookBtnText}>Book Session</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  gradientHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 220,
  },
  headerSafeArea: {
    zIndex: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  backButton: {
    padding: 5,
    marginRight: 12,
  },
  backIcon: {
    width: 14,
    height: 14,
  },
  headerTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    fontWeight: "bold",
    color: colors.white,
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 150,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    shadowColor: "rgba(52, 64, 84, 0.08)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  profileHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  profileInfoRow: {
    flexDirection: "row",
    gap: 8,
    flex: 1,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#D7DFE9",
    overflow: "hidden",
  },
  avatar: {
    width: 48,
    height: 48,
  },
  textContainer: {
    flex: 1,
    gap: 2,
  },
  tutorName: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
    lineHeight: 20,
  },
  tutorTitle: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#64748B",
    lineHeight: 20,
  },
  ratingBadge: {
    backgroundColor: "#FFF7ED",
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#FF73A7",
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  starIcon: {
    width: 12,
    height: 12,
  },
  ratingText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#FF73A7",
    lineHeight: 20,
  },
  reviewsText: {
    color: "#FF73A7",
  },
  priceRow: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
  },
  currentPrice: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#346960",
    lineHeight: 20,
  },
  oldPrice: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#64748B",
    lineHeight: 20,
    textDecorationLine: "line-through",
  },
  separator: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 12,
  },
  bioText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#475569",
    lineHeight: 20,
  },
  educationItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  educationLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  eduIcon: {
    width: 20,
    height: 20,
  },
  majorText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
    lineHeight: 20,
  },
  universityText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#475569",
    lineHeight: 20,
  },
  periodText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#0F172A",
    lineHeight: 20,
  },
  reviewItem: {
    paddingVertical: 16,
  },
  reviewItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  reviewHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  reviewAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarIcon: {
    width: 24,
    height: 24,
  },
  reviewTextDetails: {
    flex: 1,
    gap: 4,
  },
  reviewerName: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
    lineHeight: 20,
  },
  ratingDateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  starsRow: {
    flexDirection: "row",
    gap: 2,
  },
  tinyStar: {
    width: 12,
    height: 12,
  },
  reviewDate: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#0F172A",
    lineHeight: 20,
  },
  reviewComment: {
    fontFamily: fonts.rubik,
    fontSize: 10,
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
  bookBtn: {
    backgroundColor: colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 60,
  },
  bookBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
});
