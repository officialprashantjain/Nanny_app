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

export default function BeliefVsRealityScreen() {
  const router = useRouter();

  const statements = [
    { id: "1", text: "Children either have this skill or don't", isMyth: true },
    {
      id: "2",
      text: "All children can develop this skill with practice",
      isMyth: false,
    },
    { id: "3", text: "Children either have this skill or don't", isMyth: true },
    {
      id: "4",
      text: "All children can develop this skill with practice",
      isMyth: false,
    },
    { id: "5", text: "Children either have this skill or don't", isMyth: true },
    {
      id: "6",
      text: "All children can develop this skill with practice",
      isMyth: false,
    },
    { id: "7", text: "Children either have this skill or don't", isMyth: true },
    {
      id: "8",
      text: "All children can develop this skill with practice",
      isMyth: false,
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
          <View style={[styles.progressBar, { width: "50%" }]} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.mainTitle}>Common Beliefs vs Reality</Text>
        <Text style={styles.subtitle}>
          Let's address some common misconceptions about this skill:
        </Text>

        <View style={styles.listContainer}>
          {statements.map((item) => (
            <View key={item.id} style={styles.listItem}>
              <View
                style={[
                  styles.iconWrapper,
                  item.isMyth ? styles.mythIconBg : styles.realityIconBg,
                ]}
              >
                {item.isMyth ? (
                  <Text style={styles.mythIcon}>✕</Text>
                ) : (
                  <Image
                    source={require("../../../assets/icons/circle-tick.svg")}
                    style={styles.realityIcon}
                    tintColor="#10B981"
                  />
                )}
              </View>
              <Text
                style={[
                  styles.itemText,
                  item.isMyth ? styles.mythText : styles.realityText,
                ]}
              >
                {item.text}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            <Text style={{ fontWeight: "700" }}>💙 Remember:</Text> Every child
            grows at their own pace. Build a strong bond and the rest will
            follow.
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
          onPress={() => router.push("/(main)/course/key_ideas")}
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
    marginBottom: 30,
  },
  listContainer: {
    gap: 20,
    marginBottom: 30,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconWrapper: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  mythIconBg: {
    backgroundColor: "#FEE2E2",
  },
  realityIconBg: {
    backgroundColor: "#D1FAE5",
  },
  mythIcon: {
    color: "#EF4444",
    fontSize: 12,
    fontWeight: "bold",
  },
  realityIcon: {
    width: 14,
    height: 14,
  },
  itemText: {
    flex: 1,
    fontFamily: fonts.rubik,
    fontSize: 14,
    lineHeight: 20,
  },
  mythText: {
    color: colors.description,
    fontWeight: "700",
  },
  realityText: {
    color: colors.description,
    fontWeight: "700",
  },
  infoBox: {
    backgroundColor: "#E0F2FE",
    padding: 20,
    borderRadius: 15,
  },
  infoText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#1E3A8A",
    lineHeight: 22,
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
