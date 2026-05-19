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

export default function ParentChildActivitiesScreen() {
  const router = useRouter();

  const activities = [
    {
      id: "1",
      title: "Daily Routine",
      subtitle: "Build consistency with everyday activities.",
      ageGroup: "Ages 4-8 years",
      icon: require("../../../assets/icons/watch.svg"),
    },
    {
      id: "2",
      title: "Family Game Night",
      subtitle: "Make learning fun with interactive games.",
      ageGroup: "Ages 5-10 years",
      icon: require("../../../assets/icons/game.svg"),
    },
    {
      id: "3",
      title: "Nature Walk Challenge",
      subtitle: "Outdoor learning experiences and exploration.",
      ageGroup: "Ages 3-7 years",
      icon: require("../../../assets/icons/tree.svg"),
    },
    {
      id: "4",
      title: "Creative Project",
      subtitle: "Express learning through art and craft",
      ageGroup: "Ages 5-9 years",
      icon: require("../../../assets/icons/creative.svg"),
    },
  ];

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
          <View style={[styles.progressBar, { width: "83%" }]} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.mainTitle}>Parent-Child Activities</Text>
        <Text style={styles.subtitle}>
          Practice working skills with interactive games.
        </Text>

        <View style={styles.activitiesContainer}>
          {activities.map((item) => (
            <View key={item.id} style={styles.activityCard}>
              <View
                style={[styles.iconWrapper, { backgroundColor: item.color }]}
              >
                <Image
                  source={item.icon}
                  style={styles.activityIcon}
                  tintColor={colors.primary}
                />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>{item.title}</Text>
                <Text style={styles.activityDesc}>{item.subtitle}</Text>
                <View style={styles.ageBadge}>
                  <Text style={styles.ageText}>{item.ageGroup}</Text>
                </View>
              </View>
            </View>
          ))}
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
          onPress={() => router.push("/(main)/course/reflection")}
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
    color: colors.primary,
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
  activitiesContainer: {
    gap: 15,
  },
  activityCard: {
    flexDirection: "row",
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    alignItems: "center",
  },
  iconWrapper: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  activityIcon: {
    width: 24,
    height: 24,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "700",
    color: colors.description,
    marginBottom: 5,
  },
  activityDesc: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    opacity: 0.6,
    lineHeight: 18,
    marginBottom: 10,
  },
  ageBadge: {
    backgroundColor: "#F3F4F6",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  ageText: {
    fontFamily: fonts.rubik,
    fontSize: 10,
    fontWeight: "700",
    color: colors.description,
    opacity: 0.8,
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
    fontWeight: "bold",
  },
});
