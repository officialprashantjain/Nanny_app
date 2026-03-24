import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router, useLocalSearchParams, useFocusEffect } from "expo-router";
import { useSelector } from "react-redux";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";
import { StatusBar } from "expo-status-bar";
import { getCourseDetails } from "../../../../src/services/courseService";
import { S3_BASE_URL } from "../../../../src/constants/config";

export default function SubModulesScreen() {
  const { courseId, moduleId } = useLocalSearchParams();
  const { selectedPlans } = useSelector((state) => state.user);

  const [moduleData, setModuleData] = useState(null);
  const [courseThumbnail, setCourseThumbnail] = useState(null);
  const [subModules, setSubModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const fetchDetails = async () => {
    if (!courseId) {
      console.warn("SubModulesScreen: No courseId found");
      setError("Invalid access. No course ID provided.");
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const result = await getCourseDetails(courseId);
      // result is { success, data: { course, modules... } } due to api.js
      const data = result?.data || result;
      
      let thumb = data.course?.thumbnail;
      if (thumb && !thumb.startsWith('http')) {
        thumb = `${S3_BASE_URL}${thumb}`;
      }
      setCourseThumbnail(thumb);

      const mod = moduleId
        ? data.modules.find((m) => m._id === moduleId)
        : data.modules[0];
      
      setModuleData(mod || null);
      setSubModules(mod?.subModules || []);
    } catch (err) {
      console.error("SubModulesScreen: Failed to fetch:", err);
      setError("Failed to load sub-modules. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    fetchDetails();
  }, [courseId, moduleId]);

  useFocusEffect(
    React.useCallback(() => {
      fetchDetails();
    }, [courseId, moduleId])
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.centerState}>
          <Text style={styles.errorText}>{error}</Text>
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
          <Text style={styles.backText}>Modules</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Page Title */}
        <Text style={styles.pageTitle}>{moduleData?.title ?? "Module"}</Text>
        {moduleData?.summary ? (
          <Text style={styles.pageSubtitle}>{moduleData.summary}</Text>
        ) : (
          <Text style={styles.pageSubtitle}>
            Choose a sub-module to dive deeper into each topic.
          </Text>
        )}

        {/* Sub-module cards */}
        {subModules.map((subMod) => {
          let modThumbnail = subMod.thumbnail;
          if (modThumbnail && !modThumbnail.startsWith('http')) {
            modThumbnail = `${S3_BASE_URL}${modThumbnail}`;
          }

          return (
            <TouchableOpacity
              key={subMod._id}
              style={styles.card}
              onPress={() => {
                router.push({
                  pathname: "/(main)/course/sub-module/submodule-synopsis",
                  params: { courseId, moduleId: moduleData?._id ?? moduleId, subModuleId: subMod._id },
                });
              }}
              activeOpacity={0.7}
            >
              <View style={styles.cardContentRow}>
                <Image
                  source={{ uri: modThumbnail || courseThumbnail || "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80" }}
                  style={styles.cardImage}
                  contentFit="cover"
                />
                <View style={styles.cardTextContent}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardTitle}>{subMod.title}</Text>
                  </View>

                  {subMod.synopsis ? (
                    <Text style={styles.cardDesc} numberOfLines={2}>{subMod.synopsis}</Text>
                  ) : null}
                </View>
              </View>

              {/* Progress Section (0% by default, progress tracking TBD) */}
              <View style={styles.progressLabelRow}>
                <Text style={styles.progressLabel}>Progress</Text>
                <Text style={styles.progressPct}>0%</Text>
              </View>
              <View style={styles.progressBg}>
                <View style={[styles.progressFill, { width: "0%" }]} />
              </View>

              {/* Footer Row */}
              <View style={styles.cardFooter}>
                {subMod.durationText ? (
                  <Text style={styles.lessonsText}>{subMod.durationText}</Text>
                ) : (
                  <Text style={styles.lessonsText} />
                )}
                <View style={styles.startBtn}>
                  <Text style={styles.startBtnText}>Start</Text>
                  <Image
                    source={require("../../../../assets/svgs/back-arrow.svg")}
                    style={styles.startArrow}
                    contentFit="contain"
                  />
                </View>
              </View>
            </TouchableOpacity>
          );
        })}

        {subModules.length === 0 && (
          <Text style={styles.emptyText}>No sub-modules available for this module.</Text>
        )}

        {/* Tip at bottom */}
        <View style={styles.tipBox}>
          <Text style={styles.tipText}>
            <Text style={styles.tipBold}>Tip: </Text>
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
    backgroundColor: Colors.white,
  },
  centerState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 14,
    color: Colors.ui.red,
    fontFamily: Fonts.regular,
    textAlign: "center",
    paddingHorizontal: 20,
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
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 25,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 6,
  },
  pageSubtitle: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 20,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Elevation for Android
    elevation: 3,
    position: 'relative',
  },
  pillContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    gap: 4,
    zIndex: 10,
  },
  planPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  proPill: {
    backgroundColor: '#E3F2FD',
    borderColor: '#2196F3',
  },
  premiumPill: {
    backgroundColor: '#FFF8E1',
    borderColor: '#FFC107',
  },
  pillText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#333',
    fontFamily: Fonts.regular,
  },
  cardContentRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: Colors.neutral.lightest,
  },
  cardTextContent: {
    flex: 1,
    justifyContent: "center",
  },
  cardHeader: {
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  cardDesc: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 19,
    marginBottom: 16,
  },
  progressLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  progressLabel: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    fontWeight: "600",
  },
  progressPct: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    fontWeight: "600",
  },
  progressBg: {
    height: 6,
    backgroundColor: Colors.neutral.light,
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 16,
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  lessonsText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  startBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  startBtnText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: "700",
    fontFamily: Fonts.regular,
  },
  startArrow: {
    width: 14,
    height: 14,
    transform: [{ scaleX: -1 }],
    tintColor: Colors.primary,
  },
  tipBox: {
    backgroundColor: Colors.ui.tagBackground,
    borderRadius: 12,
    padding: 14,
    marginTop: 6,
  },
  tipText: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },
  tipBold: {
    fontWeight: "700",
    color: Colors.primary,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    textAlign: "center",
    marginVertical: 30,
  },
});
