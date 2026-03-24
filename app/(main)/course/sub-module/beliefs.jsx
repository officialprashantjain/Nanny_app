import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";
import { StatusBar } from "expo-status-bar";
import { getCourseDetails } from "../../../../src/services/courseService";
import { S3_BASE_URL } from "../../../../src/constants/config";

const { width } = Dimensions.get("window");


export default function BeliefsScreen() {
  const insets = useSafeAreaInsets();
  const { courseId, moduleId, subModuleId } = useLocalSearchParams();

  const [beliefPairs, setBeliefPairs] = useState([]);
  const [courseThumbnail, setCourseThumbnail] = useState(null);
  const [subModuleTitle, setSubModuleTitle] = useState("Beliefs vs Reality");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("BeliefsScreen: params:", { courseId, moduleId, subModuleId });
    const fetchData = async () => {
      if (!courseId || !subModuleId) {
        console.warn("BeliefsScreen: Missing IDs");
        setError("Invalid access. Missing identifiers.");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const result = await getCourseDetails(courseId);
        // result is { success, data: { course, modules... } }
        const data = result?.data || result;
        let thumb = data.course?.thumbnail;
        if (thumb && !thumb.startsWith('http')) {
          thumb = `${S3_BASE_URL}${thumb}`;
        }
        setCourseThumbnail(thumb);

        let found = null;
        for (const mod of data.modules) {
          const sub = mod.subModules?.find((s) => s._id === subModuleId);
          if (sub) { found = sub; break; }
        }
        if (found) {
          setSubModuleTitle(found.title);
          setBeliefPairs(found.extraContents?.commonBeliefs ?? []);
        } else {
          setError("Content not found for this sub-module.");
        }
      } catch (err) {
        console.error("BeliefsScreen: Failed to fetch:", err);
        setError("Failed to load content. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [courseId, subModuleId]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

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
          <Text style={styles.backText}>{subModuleTitle}</Text>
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
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image
            source={{ uri: courseThumbnail || "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80" }}
            style={styles.heroImage}
            contentFit="cover"
          />
        </View>

        <Text style={styles.pageTitle}>Common Beliefs vs Reality</Text>
        <Text style={styles.pageDesc}>
          Parents often hold common beliefs about child development. Let's
          separate fact from fiction to better support your child's growth.
        </Text>

        {/* Belief Pairs Cards */}
        {beliefPairs.length > 0 ? (
          beliefPairs.map((pair, i) => (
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
                <Text style={styles.beliefText}>{pair.misconception}</Text>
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
          ))
        ) : (
          <Text style={styles.emptyText}>No belief data available for this sub-module.</Text>
        )}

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
          onPress={() =>
            router.push({
              pathname: "/(main)/course/sub-module/key-ideas",
              params: { courseId, moduleId, subModuleId },
            })
          }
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
  centerState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    textAlign: "center",
    marginVertical: 30,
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
    paddingBottom: 30,
  },
  heroContainer: {
    width: width,
    height: 200,
    backgroundColor: Colors.neutral.lightest,
    marginBottom: 20,
  },
  heroImage: {
    width: "100%",
    height: "100%",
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
