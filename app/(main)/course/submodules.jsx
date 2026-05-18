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

export default function SubModulesScreen() {
  const router = useRouter();

  const subModules = [
    {
      id: "1",
      title: "Attention & Focus",
      description: "Develop sustained attention and concentration skills",
      progress: 42,
      week: "6 weeks",
    },
    {
      id: "2",
      title: "Memory Development",
      description: "Enhance short-term and long-term memory capabilities",
      progress: 84,
      week: "6 weeks",
    },
    {
      id: "3",
      title: "Problem Solving",
      description: "Master logical thinking and creative problem-solving",
      progress: 100,
      week: "6 weeks",
    },
    {
      id: "4",
      title: "Emotional Intelligence",
      description: "Recognize, understand, and manage emotions effectively",
      progress: 0,
      week: "6 weeks",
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
        <Text style={styles.headerTitle}>Sub Modules</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.mainTitle}>Cognitive Development</Text>
        <Text style={styles.subtitle}>
          Choose a secondary module to dive deeper into specific skills
        </Text>

        <View style={styles.listContainer}>
          {subModules.map((item) => (
            <View key={item.id} style={styles.moduleCard}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>
                {item.description}
              </Text>

              <View style={styles.progressRow}>
                <Text style={styles.progressLabel}>Progress</Text>
                <Text style={styles.progressPercent}>{item.progress}%</Text>
              </View>
              <View style={styles.progressTrack}>
                <View
                  style={[styles.progressBar, { width: `${item.progress}%` }]}
                />
              </View>

              <View style={styles.cardFooter}>
                <Text style={styles.weekText}>{item.week}</Text>
                <TouchableOpacity
                  style={styles.continueBtn}
                  onPress={() =>
                    router.push({
                      pathname: "/(main)/course/submodule-synopsis",
                      params: {
                        id: item.id,
                        title: item.title,
                        description: item.description,
                      },
                    })
                  }
                >
                  <Text style={styles.continueBtnText}>Continue</Text>
                  <Image
                    source={require("../../../assets/icons/start-arrow.svg")}
                    style={styles.btnIcon}
                    tintColor={colors.primary}
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.tipBox}>
          <Text style={styles.tipText}>
            <Text style={{ fontWeight: "bold", color: colors.description }}>
              Tip:
            </Text>{" "}
            You can progress through modules at your own pace. Complete lessons
            when you and your child are ready, and revisit them anytime for
            reinforcement.
          </Text>
        </View>
      </ScrollView>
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
    padding: 25,
    paddingBottom: 40,
  },
  mainTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 25,
    color: colors.primary,
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    opacity: 0.6,
    marginBottom: 30,
  },
  listContainer: {
    gap: 15,
  },
  moduleCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 16,
    color: colors.description,
    marginBottom: 8,
  },
  cardDesc: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    opacity: 0.6,
    lineHeight: 18,
    marginBottom: 15,
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  progressLabel: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    fontWeight: "700",
  },
  progressPercent: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.primary,
    fontWeight: "700",
  },
  progressTrack: {
    height: 6,
    backgroundColor: "#F0F4F4",
    borderRadius: 3,
    marginBottom: 15,
  },
  progressBar: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  weekText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    opacity: 0.5,
  },
  continueBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
  },
  continueBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: colors.primary,
    fontWeight: "bold",
    marginRight: 6,
  },
  btnIcon: {
    width: 12,
    height: 12,
  },
  tipBox: {
    backgroundColor: colors.background,
    padding: 20,
    borderRadius: 15,
    marginTop: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  tipText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 22,
  },
});
