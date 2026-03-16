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

const VIDEO_ITEMS = [
  {
    id: "1",
    title: "Practical Applications",
    subtitle: "real world examples",
  },
  {
    id: "2",
    title: "Common Challenges",
    subtitle: "What to expect",
  },
  {
    id: "3",
    title: "Quick Wins",
    subtitle: "Start seeing results",
  },
  {
    id: "4",
    title: "Start seeing results",
    subtitle: "Help your child concentrate longer and resist distractions",
  },
];

export default function VideoCollectionScreen() {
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
        <View style={[styles.progressBarFill, { width: "40%" }]} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Section Title */}
        <Text style={styles.sectionTitle}>Video Collection</Text>
        <Text style={styles.sectionDesc}>
          Explore a curated set of expert-led videos to deepen understanding and
          apply what you've learned in real-life situations.
        </Text>

        {/* Video List Items */}
        {VIDEO_ITEMS.map((item) => (
          <View key={item.id} style={styles.videoRow}>
            <View style={styles.videoAvatar}>
              <Image
                source={require("../../../../assets/svgs/expert.svg")}
                style={styles.avatarIcon}
                contentFit="cover"
              />
            </View>
            <View style={styles.videoTextBlock}>
              <Text style={styles.videoTitle}>{item.title}</Text>
              <Text style={styles.videoSubtitle}>{item.subtitle}</Text>
            </View>
            <Image
              source={require("../../../../assets/svgs/play-button.svg")}
              style={styles.playSmall}
              contentFit="contain"
            />
          </View>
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
          onPress={() => router.push("/main/course/sub-module/beliefs")}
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
    paddingTop: 16,
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 8,
  },
  sectionDesc: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 20,
  },
  videoRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
  },
  videoAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: Colors.ui.tagBackground,
  },
  avatarIcon: {
    width: "100%",
    height: "100%",
  },
  videoTextBlock: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  videoSubtitle: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    marginTop: 2,
  },
  playSmall: {
    width: 24,
    height: 24,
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
