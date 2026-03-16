import React, { useState } from "react";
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
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { StatusBar, Platform } from "react-native";
import CustomVideoPlayer from "../../../src/components/CustomVideoPlayer";
import { useEffect } from "react";

const { width } = Dimensions.get("window");

const PROBLEM_ITEMS = [
  "Helps your child to focus, think and manage workplace situations",
  "Helps your child to problem solve and think in the workplace",
  "Helps your child focus, think and manage workplace situations",
  "Helps your child focus, think and manage workplace situations",
];

export default function PlayingCourseScreen() {
  const insets = useSafeAreaInsets();
  useEffect(() => {
    if (Platform.OS === "android") {
      StatusBar.setTranslucent(true);
      StatusBar.setBackgroundColor("transparent");
    }
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={["bottom", "left", "right"]}>
      <ExpoStatusBar style="light" translucent backgroundColor="transparent" />
      {/* Back Button Overlay */}
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.absoluteBackBtn}
      >
        <Image
          source={require("../../../assets/svgs/back-arrow.svg")}
          style={styles.backIcon}
          contentFit="contain"
          tintColor={Colors.white}
        />
      </TouchableOpacity>

      {/* Video Player */}
      <CustomVideoPlayer style={styles.videoPlayer} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Content */}
        <Text style={styles.contentTitle}>
          Understanding Cognitive Development
        </Text>

        <Text style={styles.contentParagraph}>
          Expert insight from child development specialists.
        </Text>

        {/* Duration row */}
        <View style={styles.durationRow}>
          <Image
            source={require("../../../assets/svgs/clock.svg")}
            style={styles.clockIcon}
            contentFit="contain"
          />
          <Text style={styles.durationText}>1hr 20mins</Text>
        </View>

        {/* Problem This Solves */}
        <Text style={styles.sectionTitle}>Problem This Solves</Text>
        <View style={styles.bulletList}>
          {PROBLEM_ITEMS.map((item, i) => (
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
          style={styles.exploreBtn}
          onPress={() => router.push("/main/course/sub-module/submodules")}
        >
          <Text style={styles.exploreBtnText}>Explore Secondary Modules</Text>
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
  videoPlayer: {
    height: 230,
  },
  absoluteBackBtn: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 100,
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 8,
    borderRadius: 20,
  },
  backIcon: {
    width: 20,
    height: 20,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  contentTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 10,
  },
  contentParagraph: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 22,
    marginBottom: 22,
  },
  durationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 20,
  },
  clockIcon: {
    width: 20,
    height: 20,
  },
  durationText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 12,
  },
  bulletList: {
    gap: 10,
    marginBottom: 20,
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
  exploreBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  exploreBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
