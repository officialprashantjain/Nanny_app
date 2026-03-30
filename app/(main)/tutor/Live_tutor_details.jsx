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
import { router, useLocalSearchParams } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";
import { getCounselorsByCategory } from "../../../src/services/counselorService";
import { ActivityIndicator } from "react-native";

const { width } = Dimensions.get("window");

export default function LiveTutorDetailsScreen() {
  const { categoryId } = useLocalSearchParams();
  const [category, setCategory] = React.useState(null);
  const [counselors, setCounselors] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const fetchDetails = async () => {
      if (!categoryId) {
        setError("Category ID is missing");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const result = await getCounselorsByCategory(categoryId);
        const data = result?.data?.data || result?.data;
        if (data) {
          setCategory(data.category);
          setCounselors(data.counselors || []);
        }
      } catch (err) {
        console.error("Failed to fetch counselors details:", err);
        setError("Failed to load details");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [categoryId]);

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (error || !category) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Text
          style={{ fontFamily: Fonts.medium, color: Colors.neutral.darker }}
        >
          {error || "Category not found."}
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ marginTop: 20, padding: 10 }}
        >
          <Text style={{ color: Colors.primary, fontFamily: Fonts.bold }}>
            Go Back
          </Text>
        </TouchableOpacity>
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
              onPress={() => router.push("/(main)/Home")}
              style={styles.backBtn}
            >
              <Image
                source={require("../../../assets/svgs/white-back-button.svg")}
                style={styles.backIcon}
                contentFit="contain"
              />
              <Text style={styles.headerTitle}>{category.name}</Text>
            </TouchableOpacity>
          </SafeAreaView>

          {/* Hero Banner Section (now inside the gradient so it shares the background smoothly before overflowing) */}
          <View style={styles.heroBg}>
            <View style={styles.headerImageContainer}>
              <Image
                source={{
                  uri:
                    process.env.EXPO_PUBLIC_S3_BASE_URL + category.bannerImage,
                }}
                style={[styles.heroImage, { resizeMode: "cover" }]}
                contentFit="cover"
              />
            </View>
          </View>
        </LinearGradient>

        <View style={styles.contentWrapper}>
          {/* Info Section */}
          <View style={styles.infoSection}>
            <Text style={styles.pageTitle}>{category.name}</Text>
            <Text style={styles.pageDescription}>
              {category.description ||
                "Find an expert counselor to support your child's growth and development."}
            </Text>
          </View>

          {/* Tutors Section */}
          <View style={styles.tutorsHeader}>
            <Text style={styles.tutorsCount}>
              {counselors.length} Available Counselor
              {counselors.length !== 1 ? "s" : ""}
            </Text>
          </View>

          {counselors.map((counselor) => (
            <TouchableOpacity
              key={counselor._id}
              style={styles.tutorCard}
              onPress={() =>
                router.push({
                  pathname: "/(main)/tutor/counselorProfile",
                  params: { counselorId: counselor._id },
                })
              }
            >
              <View style={styles.tutorImageContainer}>
                <Image
                  source={
                    counselor.profilePic
                      ? { uri: counselor.profilePic }
                      : require("../../../assets/svgs/expert.svg")
                  }
                  style={styles.tutorImage}
                  contentFit="cover"
                />
              </View>
              <View style={styles.tutorInfo}>
                <View style={styles.tutorHeaderRow}>
                  <Text style={styles.tutorName}>{counselor.name}</Text>
                  <Text style={styles.tutorPrice}>
                    <Text style={styles.priceValue}>
                      ₹{counselor.pricePerHour || 0}
                    </Text>
                    / hr
                  </Text>
                </View>
                <Text style={styles.tutorRole}>
                  {counselor.specializations &&
                  counselor.specializations.length > 0
                    ? counselor.specializations.map((s) => s.name).join(" · ")
                    : "Expert Counselor"}
                </Text>

                <View style={styles.ratingRow}>
                  <View style={styles.stars}>
                    <Ionicons name="star" size={14} color={Colors.ui.star} />
                    <Text style={styles.ratingText}>
                      {counselor.rating ? counselor.rating.toFixed(1) : "0.0"} (
                      {counselor.reviewCount || 0})
                    </Text>
                  </View>
                </View>

                <Text style={styles.tutorUniversity} numberOfLines={1}>
                  {counselor.education && counselor.education.length > 0
                    ? counselor.education[0].institution
                    : counselor.experienceYears
                      ? `${counselor.experienceYears} Years Experience`
                      : "Expert Counselor"}
                </Text>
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
