import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { getCourseDetails } from "../../../../src/services/courseService";
import { S3_BASE_URL } from "../../../../src/constants/config";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";
import { StatusBar } from "expo-status-bar";



// Simple bar chart data
const BARS = [
  { label: "Week 1", value: 0.3 },
  { label: "Week 2", value: 0.5 },
  { label: "Week 3", value: 0.7 },
  { label: "Week 4", value: 0.9 },
];

export default function KeyIdeasScreen() {
  const insets = useSafeAreaInsets();
  const { courseId, moduleId, subModuleId } = useLocalSearchParams();

  const [subModule, setSubModule] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const fetchData = async () => {
      if (!courseId || !subModuleId) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const result = await getCourseDetails(courseId);
        // result is { success, data: { course, modules... } }
        const data = result?.data || result;
        let found = null;
        for (const mod of data.modules) {
          const sub = mod.subModules?.find((s) => s._id === subModuleId);
          if (sub) { found = sub; break; }
        }
        if (found) {
          setSubModule(found);
        } else {
          setError("Content not found.");
        }
      } catch (err) {
        setError("Failed to load content.");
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

  const points = subModule?.whatYouWillLearn ?? [];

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
          <Text style={styles.backText}>{subModule?.title || "Key Work"}</Text>
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: "60%" }]} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.pageTitle}>Key Ideas & Visual Summary</Text>
        <Text style={styles.pageDesc}>
          A quick overview of the core principles from this module, distilled
          into actionable insights for daily life.
        </Text>

        {/* Key Points */}
        {points.map((point, i) => (
          <View key={i} style={styles.pointRow}>
            <Image
              source={require("../../../../assets/svgs/pointer.svg")}
              style={styles.pointerIcon}
              contentFit="contain"
            />
            <Text style={styles.pointText}>{point}</Text>
          </View>
        ))}
        {points.length === 0 && (
          <Text style={styles.emptyText}>No key ideas available.</Text>
        )}


        {/* Bar Chart */}
        <Text style={styles.chartTitle}>Development Journey</Text>
        <View style={styles.chartContainer}>
          {BARS.map((bar) => (
            <View key={bar.label} style={styles.barColumn}>
              <View style={styles.barWrapper}>
                <View
                  style={[
                    styles.bar,
                    { height: `${Math.round(bar.value * 100)}%` },
                  ]}
                />
              </View>
              <Text style={styles.barLabel}>{bar.label}</Text>
            </View>
          ))}
        </View>

        {/* Development Channels note */}
        <View style={styles.noteBox}>
          <Text style={styles.noteText}>
            Consistent, steady progress over time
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
              pathname: "/(main)/course/sub-module/daily-practice",
              params: { courseId, moduleId, subModuleId }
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
    marginTop: 20,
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
    fontSize: 25,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 10,
  },
  pageDesc: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 20,
  },
  pointRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 14,
  },
  pointerIcon: {
    width: 8,
    height: 8,
    marginTop: 6,
    flexShrink: 0,
  },
  pointText: {
    flex: 1,
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },
  chartTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginTop: 20,
    marginBottom: 14,
  },
  chartContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: 220,
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    justifyContent: "space-around",
  },
  barColumn: {
    flex: 1,
    alignItems: "center",
    height: "100%",
  },
  barWrapper: {
    flex: 1,
    justifyContent: "flex-end",
    width: "100%",
    alignItems: "center",
  },
  bar: {
    width: "60%",
    backgroundColor: Colors.primary,
    borderRadius: 4,
    minHeight: 8,
  },
  barLabel: {
    fontSize: 9,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    marginTop: 6,
    textAlign: "center",
  },
  noteBox: {
    marginTop: 16,
    backgroundColor: Colors.ui.tagBackground,
    borderRadius: 12,
    padding: 14,
  },
  noteText: {
    fontSize: 13,
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
    lineHeight: 20,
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
