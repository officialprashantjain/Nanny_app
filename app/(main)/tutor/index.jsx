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

export default function TutorIndexScreen() {
  const router = useRouter();
  const { name, category } = useLocalSearchParams();

  const tutors = [
    {
      id: "1",
      name: "Robert Fox",
      title: "Child Psychologist",
      rating: "4.5",
      reviews: "39",
      price: "₹30/hr",
      oldPrice: "₹49",
      bgColor: "#D7DFE9",
    },
    {
      id: "2",
      name: "Esther Howard",
      title: "University of Yorkshire",
      rating: "4.5",
      reviews: "39",
      price: "₹28/hr",
      oldPrice: "₹40",
      bgColor: "#FFE5BB",
    },
    {
      id: "3",
      name: "Darrel Steward",
      title: "Københavns Universitet",
      rating: "4.5",
      reviews: "39",
      price: "₹21/hr",
      oldPrice: "₹28",
      bgColor: "#FFD8B4",
    },
    {
      id: "4",
      name: "Guy Hawkins",
      title: "Aarhus Universitet",
      rating: "4.2",
      reviews: "21",
      price: "₹30/hr",
      oldPrice: "₹36",
      bgColor: "#D7DFE9",
    },
  ];

  const handleTutorPress = (tutor) => {
    router.push({
      pathname: "/(main)/tutor/profile",
      params: {
        id: tutor.id,
        name: tutor.name,
        title: tutor.title,
        price: tutor.price,
        rating: tutor.rating,
        reviews: tutor.reviews,
      },
    });
  };

  return (
    <View style={styles.container}>
      {/* Top Gradient Header */}
      <LinearGradient
        colors={["#346960", "#062C26"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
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
              contentFit="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Focus & Attention Support</Text>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Main Content Card */}
        <View style={styles.mainCard}>
          <Image
            source={require("../../../assets/icons/tutor-background.svg")}
            style={styles.bannerImage}
            contentFit="cover"
          />
          <Text style={styles.sectionTitle}>Focus & Attention Support</Text>
        </View>

        {/* Description Card */}
        <View style={styles.descriptionCard}>
          <Text style={styles.descriptionText}>
            This session helps children who struggle with staying focused,
            completing tasks, or managing distractions. Parents also receive
            guidance to support progress at home.
          </Text>
        </View>

        {/* Available Tutors Section */}
        <View style={styles.tutorsSection}>
          <Text style={styles.sectionTitle}>
            {tutors.length + 1} Available Tutors
          </Text>

          <View style={styles.tutorList}>
            {tutors.map((tutor) => (
              <TouchableOpacity
                key={tutor.id}
                style={styles.tutorCard}
                onPress={() => handleTutorPress(tutor)}
              >
                <View style={styles.tutorInfo}>
                  <View
                    style={[
                      styles.avatarContainer,
                      { backgroundColor: tutor.bgColor },
                    ]}
                  >
                    <Image
                      source={require("../../../assets/icons/expert-image.svg")}
                      style={styles.avatar}
                      contentFit="cover"
                    />
                  </View>
                  <View style={styles.tutorTextDetails}>
                    <Text style={styles.tutorName}>{tutor.name}</Text>
                    <Text style={styles.tutorTitle}>{tutor.title}</Text>

                    <View style={styles.ratingBadge}>
                      <View style={styles.ratingRow}>
                        <Image
                          source={require("../../../assets/icons/review-star.svg")}
                          style={styles.starIcon}
                          tintColor="#FF73A7"
                        />
                        <Text style={styles.ratingText}>
                          {tutor.rating}{" "}
                          <Text style={styles.reviewsText}>
                            ({tutor.reviews})
                          </Text>
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>

                <View style={styles.priceContainer}>
                  <Text style={styles.currentPrice}>{tutor.price}</Text>
                  <Text style={styles.oldPrice}>{tutor.oldPrice}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF6E6",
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
    paddingBottom: 40,
  },
  mainCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 8,
    paddingBottom: 12,
    marginBottom: 16,
    shadowColor: "rgba(52, 64, 84, 0.08)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  bannerImage: {
    width: "100%",
    height: 185,
    borderRadius: 14,
    marginBottom: 12,
  },
  descriptionCard: {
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
  descriptionText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
    lineHeight: 20,
    textAlign: "left",
  },
  tutorsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 20,
    marginBottom: 8,
    fontWeight: "700",
  },
  tutorList: {
    gap: 12,
  },
  tutorCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    shadowColor: "rgba(52, 64, 84, 0.08)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  tutorInfo: {
    flexDirection: "row",
    gap: 8,
    flex: 1,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: "hidden",
  },
  avatar: {
    width: 48,
    height: 48,
  },
  tutorTextDetails: {
    flex: 1,
    gap: 6,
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
    color: "#666666",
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
  priceContainer: {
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
    color: "#666666",
    lineHeight: 20,
    textDecorationLine: "line-through",
  },
});
