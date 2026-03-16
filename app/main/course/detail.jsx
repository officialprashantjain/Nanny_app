import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Modal,
  TextInput,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";

const { width } = Dimensions.get("window");

const MODULES = [
  {
    id: "1",
    title: "Cognitive Development",
    description: "Enhance your child's thinking and problem-solving skills",
    progress: 45,
    weeks: "12 weeks",
    lessons: "8 lessons",
  },
  {
    id: "2",
    title: "Emotional Intelligence",
    description: "Build emotional awareness and healthy relationships",
    progress: 28,
    weeks: "10 weeks",
    lessons: "6 lessons",
  },
  {
    id: "3",
    title: "Social Skills",
    description: "Develop confidence and communication abilities",
    progress: 90,
    weeks: "8 weeks",
    lessons: "10 lessons",
  },
  {
    id: "4",
    title: "Creative Expression",
    description: "Unlock imagination and artistic potential",
    progress: 91,
    weeks: "9 weeks",
    lessons: "7 lessons",
  },
];

export default function CourseDetailScreen() {
  const insets = useSafeAreaInsets();
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);
  const [selectedModule, setSelectedModule] = useState(null);

  const openOverlay = (mod) => {
    setSelectedModule(mod);
    setIsOverlayVisible(true);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Top Header & Hero Area */}
        <View style={styles.headerWrapper}>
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
              onPress={() => router.push("/main/course/sidebar")}
              style={styles.menuBtn}
            >
              <Ionicons name="menu" size={24} color={Colors.neutral.darker} />
            </TouchableOpacity>
          </View>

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
        </View>

        {/* Content Section (White Background) */}
        <View style={styles.contentWrapper}>
          {/* Tags */}
          <View style={styles.tagsRow}>
            {["12 Topics Each"].map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          {/* Course Title */}
          <View style={styles.courseTitleBlock}>
            <Text style={styles.courseTitle}>The 12 Nutrients Model</Text>
            <Text style={styles.courseSubtitle}>
              Link Scientifically Backed Modules
            </Text>
          </View>

          {/* Rating row */}
          <View style={styles.ratingRow}>
            <View style={styles.stars}>
              {[1, 2, 3, 4].map((s) => (
                <Ionicons
                  key={s}
                  name="star"
                  size={14}
                  color={Colors.ui.star}
                />
              ))}
              <Ionicons name="star-half" size={14} color={Colors.ui.star} />
            </View>
            <Text style={styles.ratingText}>4.3 (2,899)</Text>
          </View>

          <Text style={styles.learningJourneyTitle}>Your learning journey</Text>

          {/* Stats Grid */}
          <View style={styles.statsGrid}>
            <StatBlock number="42" label="Lessons completed" />
            <StatBlock number="3/4" label="Modules started" />
            <StatBlock number="12" label="Days streak" />
            <StatBlock number="95%" label="Average score" />
          </View>

          {/* Learning Modules */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Learning Modules</Text>
            <Text style={styles.sectionSubtitle}>
              4 modules · Flexible pacing · Expert-guided content
            </Text>

            {MODULES.map((mod) => (
              <TouchableOpacity
                key={mod.id}
                style={styles.moduleCard}
                onPress={() => openOverlay(mod)}
                activeOpacity={0.85}
              >
                <Text style={styles.moduleTitle}>{mod.title}</Text>
                <Text style={styles.moduleDesc}>{mod.description}</Text>
                <View style={styles.progressRow}>
                  <View style={styles.progressBarBg}>
                    <View
                      style={[
                        styles.progressBarFill,
                        { width: `${mod.progress}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.progressPct}>{mod.progress}%</Text>
                </View>
                <View style={styles.moduleFooter}>
                  <Text style={styles.moduleWeeks}>{mod.weeks}</Text>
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
            ))}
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
          onPress={() => router.push("/main/course/overview")}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>
      </View>

      {/* ── Course Detail Overlay (Half-Screen Sheet) ── */}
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
                {/* Content in Overlay */}
                <View style={styles.overlayContentWrapper}>
                  <View style={styles.courseTitleBlock}>
                    <Text style={styles.courseTitle}>
                      {selectedModule?.title}
                    </Text>
                    <Text style={styles.courseSubtitle}>
                      {selectedModule?.description}
                    </Text>
                  </View>

                  {/* Duration & Lessons Info (Vertical Rows with Icons) */}
                  <View style={styles.moduleInfoColumn}>
                    <View style={styles.infoRow}>
                      <Ionicons
                        name="time-outline"
                        size={18}
                        color={Colors.neutral.medium}
                      />
                      <View style={styles.infoTextWrapper}>
                        <Text style={styles.infoLabel}>Duration</Text>
                        <Text style={styles.infoValue}>
                          {selectedModule?.weeks}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.infoRow}>
                      <Ionicons
                        name="time-outline"
                        size={18}
                        color={Colors.neutral.medium}
                      />
                      <View style={styles.infoTextWrapper}>
                        <Text style={styles.infoLabel}>Lessons</Text>
                        <Text style={styles.infoValue}>
                          {selectedModule?.lessons}
                        </Text>
                      </View>
                    </View>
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
                    setIsOverlayVisible(false);
                    router.push("/main/course/overview");
                  }}
                >
                  <Text style={styles.enrolBtnText}>Enrol Now</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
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
  overlayHeroBg: {
    width: "100%",
    height: 120,
    backgroundColor: Colors.ui.tagBackground,
    alignItems: "center",
  },
  overlayImageContainer: {
    width: "90%",
    height: 160,
    backgroundColor: Colors.white,
    borderRadius: 12,
    marginTop: 20,
    padding: 10,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  overlayContentWrapper: {
    paddingTop: 24,
    paddingBottom: 40,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 24,
    width: "100%",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  modalTitle: {
    fontSize: 14,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    lineHeight: 22,
    marginBottom: 20,
    textAlign: "center",
  },
  starsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginBottom: 20,
  },
  commentLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 8,
  },
  commentInput: {
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 13,
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
    minHeight: 70,
    textAlignVertical: "top",
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.neutral.light,
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  submitBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  submitBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
