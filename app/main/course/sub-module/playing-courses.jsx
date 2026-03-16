import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Dimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";
import SubmitReviewOverlay from "./submit-review";

const { width } = Dimensions.get("window");

const REFLECT_ITEMS = [
  "What's one thing you learned from this module?",
  "How might you use this insight with your child?",
  "What's one thing you learned from this module?",
  "How might you use this insight with your child?",
];

const NEXT_MODULES = [
  { id: "1", title: "Emotional Regulation" },
  { id: "2", title: "Social Communication" },
  { id: "3", title: "Problem Solving" },
];

export default function PlayingCoursesScreen() {
  const insets = useSafeAreaInsets();
  const [showReviewOverlay, setShowReviewOverlay] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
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
        <Text style={styles.progressCounter}>7/7</Text>
      </View>

      {/* Progress Bar (full) */}
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: "100%" }]} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Title Section */}
        <Text style={styles.pageTitle}>Reflection & Next Steps</Text>
        <Text style={styles.pageDesc}>
          Let's address some misconceptions about this edit
        </Text>

        {/* Reflection Box */}
        <View style={styles.reflectBox}>
          <Text style={styles.reflectHeading}>Take a moment to reflect:</Text>
          <View style={styles.reflectList}>
            {REFLECT_ITEMS.map((item, i) => (
              <View key={i} style={styles.reflectRow}>
                <Image
                  source={require("../../../../assets/svgs/pointer.svg")}
                  style={styles.pointerIcon}
                  contentFit="contain"
                  tintColor={Colors.neutral.darker}
                />
                <Text style={styles.reflectText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Suggested Next Modules */}
        <Text style={styles.sectionTitle}>Suggested Next Modules</Text>
        {NEXT_MODULES.map((mod) => (
          <TouchableOpacity
            key={mod.id}
            style={styles.moduleRow}
            onPress={() => router.push("/main/course/detail")}
            activeOpacity={0.75}
          >
            <Text style={styles.moduleRowText}>{mod.title}</Text>
            <Ionicons
              name="arrow-forward"
              size={18}
              color={Colors.neutral.medium}
            />
          </TouchableOpacity>
        ))}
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
          onPress={() => setShowReviewOverlay(true)}
        >
          <Text style={styles.nextBtnText}>Back to modules</Text>
        </TouchableOpacity>
      </View>

      {/* Submit Review Overlay */}
      <SubmitReviewOverlay
        isVisible={showReviewOverlay}
        onClose={() => setShowReviewOverlay(false)}
      />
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
    justifyContent: "space-between",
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
  progressCounter: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.neutral.medium,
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
    fontSize: 22,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 8,
  },
  pageDesc: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 20,
  },
  reflectBox: {
    backgroundColor: Colors.ui.tagBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 28,
  },
  reflectHeading: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 12,
  },
  reflectList: {
    gap: 10,
  },
  reflectRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  pointerIcon: {
    width: 6,
    height: 6,
    marginTop: 7,
    flexShrink: 0,
  },
  reflectText: {
    flex: 1,
    fontSize: 13,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 14,
  },
  moduleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  moduleRowText: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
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
    borderColor: Colors.neutral.light,
  },
  prevBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.neutral.dark,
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
  submitBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
