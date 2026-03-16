import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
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

const KEY_POINTS = [
  "Encourage every child to foster new skills and improve on what they have",
  "Practice a bit every day so small efforts add up over time",
  "No child is too young to begin develop these foundational skills",
];

// Simple bar chart data
const BARS = [
  { label: "Week 1", value: 0.3 },
  { label: "Week 2", value: 0.5 },
  { label: "Week 3", value: 0.7 },
  { label: "Week 4", value: 0.9 },
];

export default function KeyIdeasScreen() {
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
          <Text style={styles.backText}>Key Work</Text>
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: "60%" }]} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.pageTitle}>Key Ideas & Visual Summary</Text>
        <Text style={styles.pageDesc}>
          A quick overview of the core principles from this module, distilled
          into actionable insights for daily life.
        </Text>

        {/* Key Points */}
        {KEY_POINTS.map((point, i) => (
          <View key={i} style={styles.pointRow}>
            <Image
              source={require("../../../../assets/svgs/pointer.svg")}
              style={styles.pointerIcon}
              contentFit="contain"
            />
            <Text style={styles.pointText}>{point}</Text>
          </View>
        ))}

        {/* Bar Chart */}
        <Text style={styles.chartTitle}>Development Journey</Text>
        <View style={styles.chartContainer}>
          {BARS.map((bar) => (
            <View key={bar.label} style={styles.barColumn}>
              <View style={styles.barWrapper}>
                <View
                  style={[
                    styles.bar,
                    { height: `${Math.round(bar.value * 100)}%` },
                  ]}
                />
              </View>
              <Text style={styles.barLabel}>{bar.label}</Text>
            </View>
          ))}
        </View>

        {/* Development Channels note */}
        <View style={styles.noteBox}>
          <Text style={styles.noteText}>
            Consistent, steady progress over time
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
      >
        <TouchableOpacity style={styles.prevBtn} onPress={() => router.back()}>
          <Text style={styles.prevBtnText}>Previous</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => router.push("/main/course/sub-module/daily-practice")}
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
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 30,
  },
  pageTitle: {
    fontSize: 25,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 10,
  },
  pageDesc: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 20,
  },
  pointRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 14,
  },
  pointerIcon: {
    width: 8,
    height: 8,
    marginTop: 6,
    flexShrink: 0,
  },
  pointText: {
    flex: 1,
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },
  chartTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginTop: 20,
    marginBottom: 14,
  },
  chartContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: 220,
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    justifyContent: "space-around",
  },
  barColumn: {
    flex: 1,
    alignItems: "center",
    height: "100%",
  },
  barWrapper: {
    flex: 1,
    justifyContent: "flex-end",
    width: "100%",
    alignItems: "center",
  },
  bar: {
    width: "60%",
    backgroundColor: Colors.primary,
    borderRadius: 4,
    minHeight: 8,
  },
  barLabel: {
    fontSize: 9,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    marginTop: 6,
    textAlign: "center",
  },
  noteBox: {
    marginTop: 16,
    backgroundColor: Colors.ui.tagBackground,
    borderRadius: 12,
    padding: 14,
  },
  noteText: {
    fontSize: 13,
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },
  bottomBar: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.lighter,
    gap: 12,
  },
  prevBtn: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  prevBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.primary,
    fontFamily: Fonts.regular,
  },
  nextBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  nextBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
