import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useSelector } from "react-redux";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { getCourseDetails } from "../../../src/services/courseService";
import { S3_BASE_URL } from "../../../src/constants/config";

const { width } = Dimensions.get("window");

export default function CourseOverviewScreen() {
  const insets = useSafeAreaInsets();
  const { courseId, moduleId } = useLocalSearchParams();
  const { selectedPlans } = useSelector((state) => state.user);

  const [courseData, setCourseData] = useState(null);
  const [currentModule, setCurrentModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("CourseOverviewScreen: params:", { courseId, moduleId });
    const fetchDetails = async () => {
      if (!courseId) {
        console.warn("CourseOverviewScreen: No courseId found");
        setError("Invalid access. No course ID provided.");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const result = await getCourseDetails(courseId);
        // api.js unwraps response.data, so result is { success, data }
        const data = result?.data || result;
        setCourseData(data);

        // ─── Filter Modules by Subscription Plan ───
        let allowedModules = data.modules || [];
        if (selectedPlans && selectedPlans.length > 0) {
          allowedModules = allowedModules.filter((mod) => {
            const allowedPlans = mod?.accessControl?.allowedPlans || [];
            if (allowedPlans.length === 0) return true;
            return allowedPlans.some((p) => {
              const planName = (typeof p === 'string' ? p : p?.name)?.toLowerCase();
              if (planName === 'free') return true;
              return selectedPlans.some(s => s.toLowerCase() === planName);
            });
          });
        }

        // Pick the module by moduleId or the first one from ALLOWED modules
        if (moduleId) {
          const mod = allowedModules.find((m) => m._id === moduleId);
          if (mod) {
            setCurrentModule(mod);
          } else if (allowedModules.length > 0) {
            setCurrentModule(allowedModules[0]);
          } else {
            setError("You do not have access to any modules in this course with your current plan.");
          }
        } else {
          setCurrentModule(allowedModules[0] || null);
          if (allowedModules.length === 0 && data.modules.length > 0) {
             setError("You do not have access to these modules. Please upgrade your plan.");
          }
        }
      } catch (err) {
        console.error("CourseOverviewScreen: Failed to fetch:", err);
        setError("Failed to load module info. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [courseId, moduleId]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (error || !courseData) {
    return (
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.centerState}>
          <Text style={styles.errorText}>{error || "Module not found."}</Text>
        </View>
      </SafeAreaView>
    );
  }

  const { course } = courseData;
  const mod = currentModule;

  let thumbnail = course.thumbnail;
  if (thumbnail && !thumbnail.startsWith('http')) {
    thumbnail = `${S3_BASE_URL}${thumbnail}`;
  }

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
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {/* Hero Section */}
        <View style={styles.heroBg}>
          <View style={styles.headerImageContainer}>
            {thumbnail ? (
              <Image
                source={{ uri: thumbnail }}
                style={styles.heroImage}
                contentFit="cover"
              />
            ) : (
              <View style={[styles.heroImage, styles.placeholderHero]}>
                <Ionicons name="book-outline" size={64} color={Colors.primary} />
              </View>
            )}
          </View>
        </View>

        {/* Course Title Block */}
        <View style={styles.courseTitleBlock}>
          <Text style={styles.courseTitleMain}>{course.title}</Text>
          {course.subtitle ? (
            <Text style={styles.courseSubtitle}>{course.subtitle}</Text>
          ) : null}
        </View>

        {/* Rating row */}
        {course.rating > 0 && (
          <View style={styles.ratingRow}>
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Ionicons
                  key={s}
                  name={
                    s <= Math.floor(course.rating)
                      ? "star"
                      : s - 0.5 <= course.rating
                      ? "star-half"
                      : "star-outline"
                  }
                  size={14}
                  color={Colors.ui.star}
                />
              ))}
            </View>
            <Text style={styles.ratingText}>
              {course.rating.toFixed(1)} ({course.reviewCount.toLocaleString()})
            </Text>
          </View>
        )}

        {/* Card Overlay with module info */}
        <View style={styles.cardOverlay}>
          {mod ? (
            <>
              <Text style={styles.courseTitle}>{mod.title}</Text>
              {mod.summary ? (
                <Text style={styles.courseDescription}>{mod.summary}</Text>
              ) : null}

              <View style={styles.statsContainer}>
                {mod.durationText ? (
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
                      <Text style={styles.statValue}>{mod.durationText}</Text>
                    </View>
                  </View>
                ) : null}

                {mod.lessonsCount > 0 ? (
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
                      <Text style={styles.statValue}>
                        {mod.lessonsCount} lessons
                      </Text>
                    </View>
                  </View>
                ) : null}
              </View>
            </>
          ) : (
            <Text style={styles.courseDescription}>No module data available.</Text>
          )}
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
          onPress={() =>
            router.push({
              pathname: "/(main)/course/sub-module/submodules",
              params: { courseId, moduleId: mod?._id ?? moduleId },
            })
          }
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
  centerState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 14,
    color: Colors.ui.red,
    fontFamily: Fonts.regular,
    textAlign: "center",
    paddingHorizontal: 20,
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
  placeholderHero: {
    backgroundColor: Colors.ui.tagBackground,
    justifyContent: "center",
    alignItems: "center",
  },
  cardOverlay: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: 20,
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
    paddingTop: 100,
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
