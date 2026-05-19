import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function KeyIdeasScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Image
            source={require("../../../assets/icons/left-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Playing Course</Text>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressBar, { width: "66%" }]} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.mainTitle}>Key Ideas & Visual Summary</Text>
        <Text style={styles.subtitle}>
          Let's address some common misconception.
        </Text>

        <View style={styles.ideasContainer}>
          <View style={styles.ideaBox}>
            <View style={styles.ideaIconWrapper}>
              <Image
                source={require("../../../assets/icons/start-arrow.svg")}
                style={styles.ideaIcon}
                tintColor="#EF4444"
              />
            </View>
            <Text style={styles.ideaText}>
              Development is a natural process that unfolds over time
            </Text>
          </View>
          <View style={styles.ideaBox}>
            <View style={styles.ideaIconWrapper}>
              <Image
                source={require("../../../assets/icons/start-arrow.svg")}
                style={styles.ideaIcon}
                tintColor="#EF4444"
              />
            </View>
            <Text style={styles.ideaText}>
              Development is a natural process that unfolds over time
            </Text>
          </View>
          <View style={styles.ideaBox}>
            <View style={styles.ideaIconWrapper}>
              <Image
                source={require("../../../assets/icons/start-arrow.svg")}
                style={styles.ideaIcon}
                tintColor="#EF4444"
              />
            </View>
            <Text style={styles.ideaText}>
              Create a nurturing environment supporting cognitive milestones.
            </Text>
          </View>
        </View>

        <View style={styles.chartSection}>
          <Text style={styles.chartTitle}>Development Journey</Text>
          <View style={styles.chartContainer}>
            <View
              style={[
                styles.bar,
                { height: "30%", backgroundColor: "#A4AEA6" },
              ]}
            />
            <View
              style={[
                styles.bar,
                { height: "50%", backgroundColor: "#91A39B" },
              ]}
            />
            <View
              style={[
                styles.bar,
                { height: "70%", backgroundColor: "#678880" },
              ]}
            />
            <View
              style={[
                styles.bar,
                { height: "90%", backgroundColor: "#346960" },
              ]}
            />
          </View>
          <Text style={styles.chartCaption}>
            Consistent, varied practice over time
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.prevButton}
          onPress={() => router.back()}
        >
          <Text style={styles.prevText}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => router.push("/(main)/course/parent_child_activities")}
        >
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    padding: 5,
    marginRight: 10,
    justifyContent: "center",
  },
  backIcon: {
    width: 14,
    height: 14,
    tintColor: colors.description,
  },
  headerTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    fontWeight: "bold",
    color: colors.description,
    flex: 1,
  },
  progressContainer: {
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  progressTrack: {
    height: 6,
    backgroundColor: "#F0F4F4",
    borderRadius: 3,
  },
  progressBar: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  scrollContent: {
    padding: 25,
    paddingBottom: 160,
  },
  mainTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 26,
    color: colors.description,
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 22,
    opacity: 0.6,
    marginBottom: 25,
  },
  ideasContainer: {
    marginBottom: 35,
  },
  ideaBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFE6E0",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },
  ideaIconWrapper: {
    marginRight: 15,
  },
  ideaIcon: {
    width: 16,
    height: 16,
  },
  ideaText: {
    flex: 1,
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 20,
    opacity: 0.8,
  },
  chartSection: {
    alignItems: "center",
  },
  chartTitle: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "700",
    color: colors.description,
    marginBottom: 20,
  },
  chartContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: 200,
    width: "100%",
    backgroundColor: "#FFE6E0",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },
  bar: {
    width: "15%",

    borderRadius: 5,
  },
  chartCaption: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    opacity: 1,
    marginBottom: 30,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: colors.background,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  prevButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.description,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginRight: 10,
    marginBottom: 60,
    backgroundColor: colors.background,
  },
  prevText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.description,
    opacity: 0.5,
    fontWeight: "bold",
  },
  nextButton: {
    flex: 1,
    backgroundColor: colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginLeft: 10,
    marginBottom: 60,
  },
  nextText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "700",
  },
});
