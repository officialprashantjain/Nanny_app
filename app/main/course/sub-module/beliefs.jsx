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

const BELIEF_PAIRS = [
  {
    belief:
      "This is something that will help my child and put them into action",
    reality:
      "This is something that will help my child and put them into action",
  },
  {
    belief: "My child can develop this skill through guided practice",
    reality: "My child can develop this skill through guided practice",
  },
  {
    belief: "This is not something my child already does this on their own",
    reality: "This is not something my child already does this on their own",
  },
  {
    belief: "This is something that will help my child if they apply regularly",
    reality:
      "This is something that will help my child if they apply regularly",
  },
  {
    belief: "This is not something my child needs at their current age",
    reality: "This is not something my child needs at their current age",
  },
  {
    belief: "Children learn better with expert-guided, structured help",
    reality: "Children learn better with expert-guided, structured help",
  },
];

export default function BeliefsScreen() {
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
          <Text style={styles.backText}>Beliefs vs Reality</Text>
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: "45%" }]} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.pageTitle}>Common Beliefs vs Reality</Text>
        <Text style={styles.pageDesc}>
          Parents often hold common beliefs about child development. Let's
          separate fact from fiction to better support your child's growth.
        </Text>

        {/* Belief Pairs Cards */}
        {BELIEF_PAIRS.map((pair, i) => (
          <View key={i} style={styles.pairCard}>
            {/* Belief Row */}
            <View style={styles.itemRow}>
              <View style={styles.iconContainer}>
                <Image
                  source={require("../../../../assets/svgs/wrong.svg")}
                  style={styles.statusIcon}
                  contentFit="contain"
                />
              </View>
              <Text style={styles.beliefText}>{pair.belief}</Text>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Reality Row */}
            <View style={styles.itemRow}>
              <View style={styles.iconContainer}>
                <Image
                  source={require("../../../../assets/svgs/right.svg")}
                  style={styles.statusIcon}
                  contentFit="contain"
                />
              </View>
              <Text style={styles.realityText}>{pair.reality}</Text>
            </View>
          </View>
        ))}
        {/* Reminder Note */}
        <View style={styles.reminderBox}>
          <Text style={styles.reminderText}>
            💙 <Text style={styles.reminderBold}>Remember: </Text>
            Every child grows at their own pace. Celebrate small wins and enjoy
            the journey together!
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
          onPress={() => router.push("/main/course/sub-module/key-ideas")}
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
    fontSize: 22,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 10,
  },
  pageDesc: {
    fontSize: 15, // Matched with other sub-module info screens
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 22,
    marginBottom: 24,
  },
  pairCard: {
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
    gap: 12,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconContainer: {
    width: 15,
    height: 15,
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  statusIcon: {
    width: "100%",
    height: "100%",
  },
  beliefText: {
    flex: 1,
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },
  realityText: {
    flex: 1,
    fontSize: 15,
    color: Colors.neutral.dark,
    fontWeight: "600",
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.neutral.lighter,
    marginHorizontal: 4,
  },
  reminderBox: {
    backgroundColor: Colors.ui.tagBackground,
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
    borderStyle: "dashed",
  },
  reminderText: {
    fontSize: 14,
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
    lineHeight: 22,
    textAlign: "center",
  },
  reminderBold: {
    fontWeight: "700",
    color: Colors.primary,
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
