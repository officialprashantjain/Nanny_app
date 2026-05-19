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

export default function PlayScreen() {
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

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Video Player Placeholder */}
        <View style={styles.videoPlayer}>
          <Image
            source={require("../../../assets/icons/course-image.svg")}
            style={styles.thumbnail}
            contentFit="cover"
          />
          <View style={styles.playOverlay}>
            <View style={styles.playButtonCircle}>
              <Image
                source={require("../../../assets/icons/start-arrow.svg")}
                style={styles.playIcon}
                tintColor={colors.white}
              />
            </View>
          </View>
          <View style={styles.videoControls}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: "40%" }]} />
            </View>
            <View style={styles.timeRow}>
              <Text style={styles.timeText}>04:20</Text>
              <Text style={styles.timeText}>12:30</Text>
            </View>
          </View>
        </View>

        <View style={styles.textSection}>
          <Text style={styles.moduleTitle}>
            Understanding Cognitive Development
          </Text>
          <Text style={styles.description}>
            Expert insight from child development specialists
          </Text>

          <View style={styles.keyPoints}>
            <Text style={styles.pointTitle}>Problem This Solves</Text>
            {[
              "Helps when your child struggles with emotional regulation during stressful situations",
              "Helps when your child struggles with emotional regulation during stressful situations",
              "Helps when your child struggles with emotional regulation during stressful situations",
              "Helps when your child struggles with emotional regulation during stressful situations",
            ].map((point, index) => (
              <View key={index} style={styles.pointRow}>
                <View style={styles.pointDot} />
                <Text style={styles.pointText}>{point}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => router.push("/(main)/course/submodules")}
        >
          <Text style={styles.continueText}>Explore Secondary Modules</Text>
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
  scrollContent: {
    paddingBottom: 160,
  },
  videoPlayer: {
    width: "100%",
    height: 250,
    backgroundColor: "#000",
    position: "relative",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
    opacity: 0.6,
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  playButtonCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(52, 105, 96, 0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  playIcon: {
    width: 24,
    height: 24,
    marginLeft: 4,
  },
  videoControls: {
    position: "absolute",
    bottom: 15,
    width: "100%",
    paddingHorizontal: 20,
  },
  progressBar: {
    height: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timeText: {
    color: colors.white,
    fontFamily: fonts.rubik,
    fontSize: 12,
  },
  textSection: {
    padding: 25,
  },
  moduleTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 22,
    color: colors.description,
    marginBottom: 15,
  },
  description: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 24,
    opacity: 0.8,
    marginBottom: 25,
  },
  keyPoints: {
    padding: 20,
    borderRadius: 20,
  },
  pointTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 20,
    color: colors.description,
    marginBottom: 15,
  },
  pointRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  pointDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.description,
    marginTop: 8,
    marginRight: 12,
  },
  pointText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 20,
    opacity: 0.8,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: colors.background,
  },
  continueButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 60,
  },
  continueText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
});
