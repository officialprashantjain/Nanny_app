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
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";

const { width } = Dimensions.get("window");

export default function CourseOverviewScreen() {
  const insets = useSafeAreaInsets();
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
          <Text style={styles.backText}>About Course</Text>
        </TouchableOpacity>
        {/* <TouchableOpacity
          onPress={() => router.push("/main/course/sidebar")}
          style={styles.menuBtn}
        >
          <Ionicons name="menu" size={24} color={Colors.neutral.darker} />
        </TouchableOpacity> */}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {/* Hero Section */}
        <View style={styles.heroBg}>
          <View style={styles.headerImageContainer}>
            <Image
              source={require("../../../assets/svgs/cognitive.svg")}
              style={styles.heroImage}
              contentFit="cover"
            />
          </View>
        </View>

        {/* Course Title Block (Above Overlay) */}
        <View style={styles.courseTitleBlock}>
          <Text style={styles.courseTitleMain}>The 12 Nutrients Model</Text>
          <Text style={styles.courseSubtitle}>
            Link Scientifically Backed Modules
          </Text>
        </View>

        {/* Rating row (Above Overlay) */}
        <View style={styles.ratingRow}>
          <View style={styles.stars}>
            {[1, 2, 3, 4].map((s) => (
              <Ionicons key={s} name="star" size={14} color={Colors.ui.star} />
            ))}
            <Ionicons name="star-half" size={14} color={Colors.ui.star} />
          </View>
          <Text style={styles.ratingText}>4.3 (2,899)</Text>
        </View>

        {/* Content Section (Card Overlay) */}
        <View style={styles.cardOverlay}>
          <Text style={styles.courseTitle}>Cognitive Development</Text>
          <Text style={styles.courseDescription}>
            Enhance your child's thinking and problem-solving skills
          </Text>

          {/* Stats Rows (Vertical) */}
          <View style={styles.statsContainer}>
            {/* Duration Row */}
            <View style={styles.statRowItem}>
              <View style={styles.statIconContainer}>
                <Image
                  source={require("../../../assets/svgs/clock.svg")}
                  style={styles.statIcon}
                  contentFit="contain"
                  tintColor={Colors.primary}
                />
              </View>
              <View style={styles.statTextContainer}>
                <Text style={styles.statLabel}>DURATION</Text>
                <Text style={styles.statValue}>12 weeks</Text>
              </View>
            </View>

            {/* Lessons Row */}
            <View style={styles.statRowItem}>
              <View style={styles.statIconContainer}>
                <Image
                  source={require("../../../assets/svgs/check-circle.svg")}
                  style={styles.statIcon}
                  contentFit="contain"
                  tintColor={Colors.primary}
                />
              </View>
              <View style={styles.statTextContainer}>
                <Text style={styles.statLabel}>LESSONS</Text>
                <Text style={styles.statValue}>8 lessons</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Continue Button */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
      >
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() => router.push("/main/course/synopsis")}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>
      </View>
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
    backgroundColor: Colors.ui.tagBackground,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  backIcon: {
    width: 20,
    height: 20,
  },
  backText: {
    fontSize: 18,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    fontWeight: "700",
  },
  //   menuBtn: {
  //     padding: 4,
  //   },

  heroBg: {
    width: width,
    height: 160,
    backgroundColor: Colors.ui.tagBackground,
    alignItems: "center",
    zIndex: 10,
  },
  headerImageContainer: {
    width: width * 0.9,
    height: 200,
    backgroundColor: Colors.white,
    borderRadius: 12,
    marginTop: 40,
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
  cardOverlay: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: 20, // Reduced as title is now above
    padding: 24,
    marginBottom: 0,
    width: "100%",
    flex: 1,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  courseTitleBlock: {
    paddingTop: 100, // Matching the image overlap area
    paddingHorizontal: 16,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 10,
  },
  courseTitleMain: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  courseSubtitle: {
    fontSize: 13,
    color: Colors.neutral.medium,
    marginTop: 4,
    fontFamily: Fonts.regular,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 10,
    paddingHorizontal: 16,
    gap: 8,
  },
  stars: {
    flexDirection: "row",
    gap: 2,
  },
  ratingText: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  courseDescription: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 18,
    marginBottom: 24,
  },
  statsContainer: {
    gap: 12,
    marginBottom: 24,
  },
  statRowItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
    marginBottom: 20,
    gap: 14,
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: Colors.neutral.lightest,
    justifyContent: "center",
    alignItems: "center",
  },
  statIcon: {
    width: 20,
    height: 20,
  },
  statTextContainer: {
    flex: 1,
  },
  statLabel: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginTop: 2,
  },
  bottomBar: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.lighter,
  },
  continueBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  continueBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
