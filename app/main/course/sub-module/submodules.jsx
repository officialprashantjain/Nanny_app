import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";
import { StatusBar } from "expo-status-bar";
import CustomVideoPlayer from "../../../../src/components/CustomVideoPlayer";

const SUB_MODULES = [
  {
    id: "1",
    title: "Attention & Focus",
    description:
      "Develop sustained attention and learn concentration strategies",
    progress: 0,
    lessons: 4,
  },
  {
    id: "2",
    title: "Memory Development",
    description:
      "Discover how memory develops for long-term information retention",
    progress: 0,
    lessons: 3,
  },
  {
    id: "3",
    title: "Problem Solving",
    description: "Master logical thinking and effective problem-solving",
    progress: 0,
    lessons: 5,
  },
  {
    id: "4",
    title: "Critical Thinking",
    description: "Learn to analyse, evaluate, and think creatively",
    progress: 0,
    lessons: 4,
  },
];

export default function SubModulesScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar style="dark" />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Image
            source={require("../../../../assets/svgs/back-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
          <Text style={styles.backText}>Modules</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Page Title */}
        <Text style={styles.pageTitle}>Cognitive Development</Text>
        <Text style={styles.pageSubtitle}>
          Choose a secondary route to fit deeper into each sub-topic to this
          section.
        </Text>

        {/* Sub-module cards */}
        {SUB_MODULES.map((mod) => (
          <TouchableOpacity
            key={mod.id}
            style={styles.card}
            onPress={() =>
              router.push("/main/course/sub-module/submodule-synopsis")
            }
            activeOpacity={0.7}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{mod.title}</Text>
            </View>

            <Text style={styles.cardDesc}>{mod.description}</Text>

            {/* Progress Section */}
            <View style={styles.progressLabelRow}>
              <Text style={styles.progressLabel}>Progress</Text>
              <Text style={styles.progressPct}>{mod.progress}%</Text>
            </View>
            <View style={styles.progressBg}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: mod.progress > 0 ? `${mod.progress}%` : "0%",
                  },
                ]}
              />
            </View>

            {/* Footer Row */}
            <View style={styles.cardFooter}>
              <Text style={styles.lessonsText}>{mod.lessons} Lessons</Text>
              <View style={styles.startBtn}>
                <Text style={styles.startBtnText}>Start</Text>
                <Image
                  source={require("../../../../assets/svgs/back-arrow.svg")}
                  style={styles.startArrow}
                  contentFit="contain"
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* Tip at bottom */}
        <View style={styles.tipBox}>
          <Text style={styles.tipText}>
            <Text style={styles.tipBold}>Tip: </Text>
            You can progress through modules at your own pace. Complete lessons
            when you and your child are ready, and revisit them anytime for
            reinforcement.
          </Text>
        </View>
      </ScrollView>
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
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  backIcon: {
    width: 20,
    height: 20,
  },
  backText: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 25,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 6,
  },
  pageSubtitle: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 20,
  },
  card: {
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
  },
  cardHeader: {
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  cardDesc: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 19,
    marginBottom: 16,
  },
  progressLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  progressLabel: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    fontWeight: "600",
  },
  progressPct: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    fontWeight: "600",
  },
  progressBg: {
    height: 6,
    backgroundColor: Colors.neutral.light,
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 16,
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  lessonsText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  startBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  startBtnText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: "700",
    fontFamily: Fonts.regular,
  },
  startArrow: {
    width: 14,
    height: 14,
    transform: [{ scaleX: -1 }],
    tintColor: Colors.primary,
  },
  tipBox: {
    backgroundColor: Colors.ui.tagBackground,
    borderRadius: 12,
    padding: 14,
    marginTop: 6,
  },
  tipText: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },
  tipBold: {
    fontWeight: "700",
    color: Colors.primary,
  },
});
