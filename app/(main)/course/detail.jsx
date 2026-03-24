import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Modal,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams, useFocusEffect } from "expo-router";
import { useSelector } from "react-redux";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { getCourseDetails } from "../../../src/services/courseService";
import { S3_BASE_URL } from "../../../src/constants/config";
import AccessBlockedModal from "../../../src/components/subscription/AccessBlockedModal";

const { width } = Dimensions.get("window");

export default function CourseDetailScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  const { courseId } = params;
  const { selectedPlans } = useSelector((state) => state.user);
  console.log("CourseDetailScreen: Params on render:", params);

  const [courseData, setCourseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);
  const [selectedModule, setSelectedModule] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [requiredPlans, setRequiredPlans] = useState([]);

  const fetchDetails = async () => {
    // If courseId is missing on first render, wait a tiny bit and check again
    if (!courseId) {
      console.warn("CourseDetailScreen: courseId is currently undefined");
      const timer = setTimeout(() => {
        if (!courseId) {
          setError("Invalid course access. No course ID provided.");
          setLoading(false);
        }
      }, 500);
      return;
    }
    
    try {
      setLoading(true);
      const result = await getCourseDetails(courseId);
      // Backend returns { success: true, data: { course, modules, etc. } }
      // api.js unwraps response.data, so result is { success, data }
      setCourseData(result?.data || result);
    } catch (err) {
      console.error("CourseDetailScreen: Failed to fetch:", err);
      setError("Failed to load course. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    fetchDetails();
  }, [courseId]);

  useFocusEffect(
    React.useCallback(() => {
      fetchDetails();
    }, [courseId])
  );

  const openOverlay = (mod) => {
    setSelectedModule(mod);
    setIsOverlayVisible(true);
  };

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
          <Text style={styles.errorText}>{error || "Course not found."}</Text>
        </View>
      </SafeAreaView>
    );
  }

  const course = courseData.course;
  let modules = courseData.modules || [];
  
  // ─── Filtering removed: Show All Modules ───

  const userProgress = courseData.userProgress;
  let thumbnail = course.thumbnail;
  if (thumbnail && !thumbnail.startsWith('http')) {
    thumbnail = `${S3_BASE_URL}${thumbnail}`;
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Top Header & Hero Area */}
        <View style={styles.headerWrapper}>
          <Image
            source={{ uri: thumbnail || "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80" }}
            style={styles.headerImage}
          />
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backBtn}
            >
              <Ionicons
                name="chevron-back"
                size={22}
                color={Colors.neutral.darker}
              />
              <Text style={styles.backText}>About Course</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push({
                pathname: "/(main)/course/sidebar",
                params: { courseId, moduleId: selectedModule?._id }
              })}
              style={styles.menuBtn}
            >
              <Ionicons name="menu" size={24} color={Colors.neutral.darker} />
            </TouchableOpacity>
          </View>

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
        </View>

        {/* Content Section (White Background) */}
        <View style={styles.contentWrapper}>
          {/* Tags */}
          <View style={styles.tagsRow}>
            {modules.length > 0 && (
              <View style={styles.tag}>
                <Text style={styles.tagText}>{modules.length} Modules</Text>
              </View>
            )}
          </View>

          {/* Course Title */}
          <View style={styles.courseTitleBlock}>
            <Text style={styles.courseTitle}>{course.title}</Text>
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
                    name={s <= Math.floor(course.rating) ? "star" : s - 0.5 <= course.rating ? "star-half" : "star-outline"}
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

          {/* Learning Journey (if user has progress) */}
          {userProgress && (
            <>
              <Text style={styles.learningJourneyTitle}>Your learning journey</Text>
              <View style={styles.statsGrid}>
                <StatBlock
                  number={userProgress.completedLessonsCount ?? 0}
                  label="Lessons completed"
                />
                <StatBlock
                  number={`${userProgress.startedModulesCount ?? 0}/${modules.length}`}
                  label="Modules started"
                />
              </View>
            </>
          )}

          {/* Learning Modules */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Learning Modules</Text>
            <Text style={styles.sectionSubtitle}>
              {modules.length} modules · Flexible pacing · Expert-guided content
            </Text>

            {modules.map((mod) => {
              const modProgress = userProgress?.moduleProgress?.find(
                (p) => p.moduleId === mod._id
              );
              const pct = modProgress?.progressPercentage ?? 0;

              return (
                <TouchableOpacity
                  key={mod._id}
                  style={styles.moduleCard}
                  onPress={() => openOverlay(mod)}
                  activeOpacity={0.85}
                >
                  {/* Plan Pills */}
                  <View style={styles.pillContainer}>
                    {(mod.accessControl?.allowedPlans || []).map((plan) => {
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

                  <Text style={styles.moduleTitle}>{mod.title}</Text>
                  {mod.summary ? (
                    <Text style={styles.moduleDesc}>{mod.summary}</Text>
                  ) : null}
                  <View style={styles.progressRow}>
                    <View style={styles.progressBarBg}>
                      <View
                        style={[
                          styles.progressBarFill,
                          { width: `${pct}%` },
                        ]}
                      />
                    </View>
                    <Text style={styles.progressPct}>{pct}%</Text>
                  </View>
                  <View style={styles.moduleFooter}>
                    {mod.durationText ? (
                      <Text style={styles.moduleWeeks}>{mod.durationText}</Text>
                    ) : null}
                    <View style={styles.continueLink}>
                      <Text style={styles.continueLinkText}>Continue</Text>
                      <Ionicons
                        name="arrow-forward"
                        size={14}
                        color={Colors.primary}
                      />
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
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
          onPress={() => {
            const coursePlans = course?.accessControl?.allowedPlans || [];
            const hasAccess = coursePlans.length === 0 || 
              coursePlans.some(p => {
                const planName = (typeof p === 'string' ? p : p?.name)?.toLowerCase();
                if (planName === 'free') return true;
                return selectedPlans.some(s => s.toLowerCase() === planName);
              });

            if (hasAccess) {
              router.push({
                pathname: "/(main)/course/overview",
                params: { courseId },
              });
            } else {
              setRequiredPlans(coursePlans);
              setModalVisible(true);
            }
          }}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>
      </View>

      {/* Course Detail Overlay (Half-Screen Sheet) */}
      <Modal
        visible={isOverlayVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsOverlayVisible(false)}
      >
        <TouchableOpacity
          style={styles.sheetOverlay}
          activeOpacity={1}
          onPress={() => setIsOverlayVisible(false)}
        >
          <View style={styles.sheetContent}>
            <TouchableOpacity activeOpacity={1} style={{ flex: 1 }}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.overlayContentWrapper}>
                  {/* Module Image (Full Width) */}
                  <View style={styles.overlayImageContainer}>
                    {(() => {
                      let modThumb = selectedModule?.thumbnail;
                      if (modThumb && !modThumb.startsWith('http')) {
                        modThumb = `${S3_BASE_URL}${modThumb}`;
                      }
                      return (
                        <Image
                          source={{ uri: modThumb || thumbnail || "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80" }}
                          style={styles.overlayImage}
                          contentFit="cover"
                        />
                      );
                    })()}
                    
                    {/* Plan Pills */}
                    <View style={styles.pillContainer}>
                      {(selectedModule?.accessControl?.allowedPlans || []).map((plan) => {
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

                  <View style={styles.courseTitleBlock}>
                    <Text style={styles.courseTitle}>
                      {selectedModule?.title}
                    </Text>
                    {selectedModule?.summary ? (
                      <Text style={styles.courseSubtitle}>
                        {selectedModule.summary}
                      </Text>
                    ) : null}
                  </View>

                  <View style={styles.moduleInfoColumn}>
                    {selectedModule?.durationText ? (
                      <View style={styles.infoRow}>
                        <Ionicons
                          name="time-outline"
                          size={18}
                          color={Colors.neutral.medium}
                        />
                        <View style={styles.infoTextWrapper}>
                          <Text style={styles.infoLabel}>Duration</Text>
                          <Text style={styles.infoValue}>
                            {selectedModule.durationText}
                          </Text>
                        </View>
                      </View>
                    ) : null}
                    {selectedModule?.lessonsCount > 0 ? (
                      <View style={styles.infoRow}>
                        <Ionicons
                          name="book-outline"
                          size={18}
                          color={Colors.neutral.medium}
                        />
                        <View style={styles.infoTextWrapper}>
                          <Text style={styles.infoLabel}>Lessons</Text>
                          <Text style={styles.infoValue}>
                            {selectedModule.lessonsCount} lessons
                          </Text>
                        </View>
                      </View>
                    ) : null}
                  </View>
                </View>
              </ScrollView>

              {/* Fixed Bottom Enrol Button */}
              <View
                style={[
                  styles.overlayBottomBar,
                  { paddingBottom: Math.max(insets.bottom, 24) },
                ]}
              >
                <TouchableOpacity
                  style={styles.enrolBtn}
                  onPress={() => {
                    const modPlans = selectedModule?.accessControl?.allowedPlans || [];
                    const hasAccess = modPlans.length === 0 || 
                      modPlans.some(p => {
                        const planName = (typeof p === 'string' ? p : p?.name)?.toLowerCase();
                        if (planName === 'free') return true;
                        return selectedPlans.some(s => s.toLowerCase() === planName);
                      });

                    if (hasAccess) {
                      setIsOverlayVisible(false);
                      router.push({
                        pathname: "/(main)/course/overview",
                        params: {
                          courseId,
                          moduleId: selectedModule?._id,
                        },
                      });
                    } else {
                      setIsOverlayVisible(false);
                      setRequiredPlans(modPlans);
                      setModalVisible(true);
                    }
                  }}
                >
                  <Text style={styles.enrolBtnText}>Enrol Now</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <AccessBlockedModal 
        visible={modalVisible} 
        onClose={() => setModalVisible(false)} 
        requiredPlans={requiredPlans}
      />
    </SafeAreaView>
  );
}

const StatBlock = ({ number, label }) => (
  <View style={styles.statBlock}>
    <Text style={styles.statNumber}>{number}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ui.tagBackground,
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
  sheetOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  sheetContent: {
    backgroundColor: Colors.white,
    height: "70%",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: "hidden",
  },
  overlayContentWrapper: {
    paddingBottom: 40,
  },
  overlayImageContainer: {
    width: "100%",
    height: 200,
    backgroundColor: Colors.neutral.lightest,
    position: 'relative',
  },
  overlayImage: {
    width: "100%",
    height: "100%",
  },
  pillContainer: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    gap: 4,
    zIndex: 10,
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
  moduleInfoColumn: {
    paddingHorizontal: 16,
    marginTop: 20,
    gap: 16,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 12,
    padding: 16,
  },
  infoTextWrapper: {
    flexDirection: "column",
  },
  infoLabel: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    fontWeight: "600",
    marginBottom: 10,
  },
  infoValue: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  headerWrapper: {
    backgroundColor: Colors.ui.tagBackground,
    zIndex: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.ui.tagBackground,
  },
  contentWrapper: {
    backgroundColor: Colors.white,
    flex: 1,
    paddingTop: 90,
    zIndex: 1,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  backText: {
    fontSize: 18,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    fontWeight: "700",
  },
  menuBtn: {
    padding: 4,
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
  tagsRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingTop: 14,
    gap: 8,
  },
  tag: {
    backgroundColor: Colors.ui.tagBackground,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
  courseTitleBlock: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  courseTitle: {
    fontSize: 25,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 10,
  },
  courseSubtitle: {
    fontSize: 17,
    color: Colors.neutral.medium,
    marginTop: 4,
    fontFamily: Fonts.regular,
    marginBottom: 20,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 8,
    marginBottom: 30,
    gap: 6,
  },
  stars: {
    flexDirection: "row",
    gap: 2,
  },
  ratingText: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  learningJourneyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 50,
    marginTop: 16,
    marginBottom: 30,
    gap: 12,
  },
  statBlock: {
    width: (width - 140 - 12) / 2,
    height: (width - 140 - 12) / 2,
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.text.primary,
    fontFamily: Fonts.regular,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.neutral.medium,
    textAlign: "center",
    marginTop: 2,
    fontFamily: Fonts.regular,
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 120,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: Colors.neutral.medium,
    marginTop: 3,
    marginBottom: 30,
    fontFamily: Fonts.regular,
  },
  moduleCard: {
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: "hidden",
    position: 'relative',
  },
  moduleTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  moduleDesc: {
    fontSize: 13,
    color: Colors.neutral.medium,
    marginTop: 6,
    lineHeight: 20,
    fontFamily: Fonts.regular,
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    gap: 10,
  },
  progressBarBg: {
    flex: 1,
    height: 6,
    backgroundColor: Colors.neutral.light,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  progressPct: {
    fontSize: 11,
    color: Colors.neutral.medium,
    fontWeight: "600",
    fontFamily: Fonts.regular,
    width: 30,
  },
  moduleFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  moduleWeeks: {
    fontSize: 13,
    color: Colors.text.light,
    fontFamily: Fonts.regular,
  },
  continueLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  continueLinkText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
  bottomBar: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingTop: 12,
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
  overlayBottomBar: {
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.lighter,
  },
  enrolBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  enrolBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
