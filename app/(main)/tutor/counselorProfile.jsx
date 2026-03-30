import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";
import { getCounselorProfile, getCounselorReviews } from "../../../src/services/counselorService";
import { ActivityIndicator } from "react-native";

export default function counselorProfile() {
  const insets = useSafeAreaInsets();
  const { counselorId } = useLocalSearchParams();
  const [profile, setProfile] = React.useState(null);
  const [reviews, setReviews] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchProfileData = async () => {
      if (!counselorId) return setLoading(false);
      try {
        setLoading(true);
        const [profileRes, reviewsRes] = await Promise.all([
          getCounselorProfile(counselorId),
          getCounselorReviews(counselorId)
        ]);
        setProfile(profileRes?.data?.data?.counselor || profileRes?.data?.counselor);
        setReviews(reviewsRes?.data?.data?.reviews || reviewsRes?.data?.reviews || []);
      } catch (err) {
        console.error("Failed to fetch counselor profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfileData();
  }, [counselorId]);

  if (loading || !profile) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }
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
              onPress={() => router.back()}
              style={styles.backBtn}
            >
              <Image
                source={require("../../../assets/svgs/white-back-button.svg")}
                style={styles.backIcon}
                contentFit="contain"
              />
              <Text style={styles.headerTitle}>{profile.name}</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </LinearGradient>

        <View style={styles.contentWrapper}>
          {/* Profile Summary */}
          <View style={styles.profileSection}>
            <View style={styles.profileMain}>
              <View style={styles.avatarContainer}>
                <Image
                  source={profile.profilePic ? { uri: profile.profilePic } : require("../../../assets/svgs/expert.svg")}
                  style={styles.avatar}
                  contentFit="cover"
                />
              </View>
              <View style={styles.profileText}>
                <Text style={styles.tutorName}>{profile.name}</Text>
                <Text style={styles.tutorRole}>
                  {profile.specializations && profile.specializations.length > 0 
                  ? profile.specializations.map(s => s.name).join(' · ')
                  : 'Expert Counselor'}
                </Text>
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={14} color={Colors.ui.star} />
                  <Text style={styles.ratingText}>{profile.rating ? profile.rating.toFixed(1) : "0.0"} ({profile.reviewCount || 0})</Text>
                </View>
              </View>
              <Text style={styles.priceText}>
                <Text style={styles.priceValue}>₹{profile.pricePerHour || 0}</Text>/ hr
              </Text>
            </View>

            <Text style={styles.bioText}>
              {profile.bio || "No professional bio provided yet."}
            </Text>
          </View>
          {/* Subjects List */}
          <View style={styles.section}>
            {(profile.education || []).map((item, idx) => (
              <View key={idx.toString()} style={styles.courseCard}>
                <View style={styles.courseIconBg}>
                  <Image
                    source={require("../../../assets/svgs/subjectIcon.svg")}
                    style={styles.courseIcon}
                    contentFit="contain"
                  />
                </View>
                <View style={styles.courseInfo}>
                  <Text style={styles.courseTitle}>{item.degree}</Text>
                  <Text style={styles.courseSubtitle}>{item.institution}</Text>
                </View>
                <Text style={styles.courseDate}>{item.year}</Text>
              </View>
            ))}
          </View>

          {/* Review Section */}
          {reviews.map((review, idx) => (
            <View key={idx.toString()} style={styles.reviewSection}>
              <View style={styles.reviewHeader}>
                <View style={styles.reviewUser}>
                  <View style={styles.reviewAvatar}>
                    <Image
                      source={review.customerId?.profilePic ? { uri: review.customerId.profilePic } : require("../../../assets/svgs/expert.svg")}
                      style={styles.fullImage}
                    />
                  </View>
                  <View>
                    <Text style={styles.reviewerName}>{review.customerId?.name || "Verified Customer"}</Text>
                    <View style={styles.reviewStars}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Ionicons
                          key={s}
                          name="star"
                          size={12}
                          color={s <= review.rating ? Colors.ui.star : Colors.neutral.light}
                        />
                      ))}
                      <Text style={styles.reviewDate}>
                        {new Date(review.createdAt).toLocaleDateString()}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              {review.review && (
                <Text style={styles.reviewContent}>
                  "{review.review}"
                </Text>
              )}
            </View>
          ))}
          {reviews.length === 0 && (
            <View style={{ padding: 20, alignItems: 'center' }}>
               <Text style={{ fontFamily: Fonts.regular, color: Colors.neutral.medium }}>No reviews yet.</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Book Session Button */}
      <View
        style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 24) }]}
      >
        <TouchableOpacity
          style={styles.bookBtn}
          onPress={() => router.push({
            pathname: "/(main)/tutor/choose_time",
            params: { counselorId }
          })}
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
    backgroundColor: Colors.white,
  },
  header: {
    paddingBottom: 160, // Padding to create the background for the overlapping profile section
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
    backgroundColor: Colors.white, // Scroll view background should be white to prevent color changes when pulled
  },
  scrollContent: {
    paddingBottom: 100, // For footer
    backgroundColor: Colors.white,
  },
  profileSection: {
    padding: 20,
    backgroundColor: Colors.white,
    borderRadius: 20,
    marginHorizontal: 20,
    marginTop: -140, // overlap the gradient
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  contentWrapper: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingTop: 10,
  },
  profileMain: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: "hidden",
    backgroundColor: Colors.neutral.light,
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  profileText: {
    flex: 1,
    marginLeft: 14,
  },
  tutorName: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  tutorRole: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    marginVertical: 2,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    color: Colors.ui.star,
    fontWeight: "700",
    fontFamily: Fonts.regular,
  },
  priceText: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    textAlign: "right",
  },
  priceValue: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.neutral.darker,
  },
  bioText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  courseCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
  },
  courseIconBg: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: Colors.ui.tagBackground,
    justifyContent: "center",
    alignItems: "center",
  },
  courseIcon: {
    width: 24,
    height: 24,
  },
  courseInfo: {
    flex: 1,
    marginLeft: 14,
  },
  courseTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  courseSubtitle: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  courseDate: {
    fontSize: 12,
    color: Colors.neutral.light,
    fontFamily: Fonts.regular,
  },
  reviewSection: {
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 16,
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
  },
  reviewHeader: {
    marginBottom: 10,
  },
  reviewUser: {
    flexDirection: "row",
    alignItems: "center",
  },
  reviewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: Colors.neutral.light,
    overflow: "hidden",
  },
  fullImage: {
    width: "100%",
    height: "100%",
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  reviewStars: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  reviewDate: {
    fontSize: 11,
    color: Colors.neutral.medium,
    marginLeft: 6,
    fontFamily: Fonts.regular,
  },
  reviewContent: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    fontStyle: "italic",
    lineHeight: 18,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.lighter,
  },
  bookBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    height: 54,
    justifyContent: "center",
    alignItems: "center",
  },
  bookBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
