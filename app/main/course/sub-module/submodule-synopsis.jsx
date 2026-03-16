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
import { router } from "expo-router";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";
import { StatusBar } from "expo-status-bar";

const { width } = Dimensions.get("window");

const LEARN_ITEMS = [
  "Core skills in critical thinking",
  "Why this skill matters for development",
  "How to recognise progress and growth",
];

export default function SubModuleSynopsisScreen() {
  const insets = useSafeAreaInsets();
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
          <Text style={styles.backText}>Attention</Text>
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: "15%" }]} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Title */}
        <Text style={styles.pageTitle}>Attention</Text>

        {/* Description paragraph */}
        <Text style={styles.description}>
          This sub-module explores attention as a critical foundation skill.
          Children learn to develop focused, sustained attention and
          concentration strategies that support academic and social development
          through interactive activities and child-friendly guidance. This
          module is specially designed for children in a combination with other
          learning modules.
        </Text>

        {/* What you'll learn */}
        <Text style={styles.sectionTitle}>What you'll learn</Text>
        <View style={styles.learnList}>
          {LEARN_ITEMS.map((item, i) => (
            <View key={i} style={styles.learnRow}>
              <Image
                source={require("../../../../assets/svgs/check-circle.svg")}
                style={styles.checkIcon}
                contentFit="contain"
              />
              <Text style={styles.learnText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Time Commitment section */}
        <Text style={styles.sectionTitle}>Time Commitment</Text>

        {/* Duration */}
        <View style={styles.durationRow}>
          <Image
            source={require("../../../../assets/svgs/clock.svg")}
            style={styles.clockIcon}
            contentFit="contain"
          />
          <Text style={styles.durationText}>20–30 minutes</Text>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
      >
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => router.push("/main/course/sub-module/synopsis-video")}
        >
          <Text style={styles.nextBtnText}>Next</Text>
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
  progressBarBg: {
    height: 4,
    backgroundColor: Colors.neutral.light,
    marginHorizontal: 16,
    borderRadius: 2,
    marginBottom: 4,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 30,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 22,
    marginBottom: 50,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
    marginBottom: 14,
  },
  learnList: {
    gap: 12,
    marginBottom: 50,
  },
  learnRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkIcon: {
    width: 22,
    height: 22,
  },
  learnText: {
    flex: 1,
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },
  durationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 24,
  },
  clockIcon: {
    width: 20,
    height: 20,
  },
  durationText: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    fontWeight: "600",
  },
  durationText: {
    fontSize: 20,
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
    fontWeight: "600",
  },
  bottomBar: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.lighter,
  },
  nextBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  nextBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
