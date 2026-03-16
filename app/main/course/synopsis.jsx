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
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";

const WHY_ITEMS = [
  "Helps develop your child's attention and workplace concentration",
  "Helps your child focus, think and manage workplace situations",
  "Helps your child to problem solve and think in the workplace",
];

const GAIN_ITEMS = [
  "Core skills in critical thinking",
  "Why this skill matters for development",
  "Practical strategies and activities",
  "How to recognise progress and growth",
];

export default function SynopsisScreen() {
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
          <Text style={styles.backText}>Module</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Main Title */}
        <Text style={styles.mainTitle}>What is this{"\n"}module about?</Text>

        {/* Intro paragraph */}
        <Text style={styles.introParagraph}>
          This comprehensive module is designed to introduce foundational skills
          in cognitive development. Through a combination of expert guidance,
          interactive activities, and engaging videos, your child will explore
          key concepts and develop practical solutions.
        </Text>

        {/* Section: Why this matters */}
        <Text style={styles.sectionTitle}>Why this matters right now</Text>
        <Text style={styles.sectionSubtitle}>
          Early development of these skills creates a strong foundation for
          academic success, personal growth, and healthy social relationships.
          This module is specially designed for children aged 4–8 to learn at
          their own pace.
        </Text>
        <View style={styles.bulletList}>
          {WHY_ITEMS.map((item, i) => (
            <View key={i} style={styles.bulletRow}>
              <Image
                source={require("../../../assets/svgs/pointer.svg")}
                style={styles.pointerIcon}
                contentFit="contain"
              />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Section: What you will gain */}
        <Text style={styles.sectionTitle}>What you will gain</Text>
        <View style={styles.bulletList}>
          {GAIN_ITEMS.map((item, i) => (
            <View key={i} style={styles.bulletRow}>
              <Image
                source={require("../../../assets/svgs/pointer.svg")}
                style={styles.pointerIcon}
                contentFit="contain"
              />
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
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
          style={styles.watchBtn}
          onPress={() => router.push("/main/course/playing")}
        >
          <Text style={styles.watchBtnText}>Watch First Video</Text>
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

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  mainTitle: {
    fontSize: 25,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    lineHeight: 34,
    marginBottom: 14,
  },
  introParagraph: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 22,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 12,
  },
  bulletList: {
    marginBottom: 24,
    gap: 10,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  pointerIcon: {
    width: 6,
    height: 6,
    marginTop: 7,
  },
  bulletText: {
    flex: 1,
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },
  bottomBar: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.lighter,
  },
  watchBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  watchBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
