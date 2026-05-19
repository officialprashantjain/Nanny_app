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
import { useRouter, useLocalSearchParams } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function SubModuleSynopsisScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { title, description } = params;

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
        <Text style={styles.headerTitle}>Synopsis</Text>
      </View>

      {/* Progress Bar just below header */}
      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressBar, { width: "33%" }]} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.mainTitle}>{title || "Cognitive Development"}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What is this module about?</Text>
          <Text style={styles.sectionText}>
            {description ||
              "This comprehensive module is designed to develop foundational skills in cognitive development . Through a combination of expert guidance, interactive activities, and engaging videos, your child will explore key concepts and develop practical abilities."}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What you will learn</Text>
          <View style={styles.bulletItem}>
            <View style={styles.bullet} />
            <Text style={styles.bulletText}>
              Deeper understanding of core concepts
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <View style={styles.bullet} />
            <Text style={styles.bulletText}>
              Practical activities you can do together
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <View style={styles.bullet} />
            <Text style={styles.bulletText}>
              Expert guidance from child development specialists.
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <View style={styles.bullet} />
            <Text style={styles.bulletText}>
              Progress tracking and celebration of milestones.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why this matters right now</Text>
          <Text style={styles.sectionText}>
            Early development of these skills creates a strong foundation for
            academic success, personal growth, and healthy social relationships.
            This module is specially designed for children aged 4-8 to learn at
            their own pace.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What this module is NOT</Text>
          <Text style={styles.sectionText}>
            This is not a replacement for professional advice. If you have
            concerns about your child's development, please consult with a
            qualified professional. This module is an educational supplement
            designed to support healthy development.
          </Text>
        </View>

        <View style={styles.infoCardRow}>
          <View style={styles.infoCard}>
            <View style={styles.infoIconWrapper}>
              <Image
                source={require("../../../assets/icons/clock.svg")}
                style={styles.infoIcon}
                tintColor={colors.primary}
              />
            </View>
            <View>
              <Text style={styles.infoLabel}>Time Commitment</Text>
              <Text style={styles.infoValue}>30 Mins per week</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.watchButton, { backgroundColor: colors.secondary }]}
          onPress={() => router.push("/(main)/course/submodule-play")}
        >
          <Text style={styles.watchText}>Next</Text>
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
    fontSize: 28,
    color: colors.primary,
    marginBottom: 25,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 22,
    color: colors.description,
    marginBottom: 12,
  },
  sectionText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 22,
    opacity: 0.8,
  },
  bulletItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 10,
    paddingRight: 20,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.description,
    marginTop: 8,
    marginRight: 12,
  },
  bulletText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 22,
    opacity: 0.8,
  },
  infoCardRow: {
    marginBottom: 20,
    marginTop: 10,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background,
    padding: 16,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.background,
  },
  infoIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  infoIcon: {
    width: 20,
    height: 20,
  },
  infoLabel: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    opacity: 0.5,
  },
  infoValue: {
    fontFamily: fonts.chocoShake,
    fontSize: 22,
    color: colors.description,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: colors.background,
  },
  watchButton: {
    backgroundColor: colors.secondary,
    height: 55,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 60,
  },
  watchText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
});
