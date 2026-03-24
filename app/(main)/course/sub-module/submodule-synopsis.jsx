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

export default function SubModuleSynopsisScreen() {
  const insets = useSafeAreaInsets();
  const { courseId, moduleId, subModuleId } = useLocalSearchParams();

  const [subModule, setSubModule] = useState(null);
  const [activeThumbnail, setActiveThumbnail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("SubModuleSynopsisScreen: params:", { courseId, moduleId, subModuleId });
    const fetchData = async () => {
      if (!courseId || !subModuleId) {
        console.warn("SubModuleSynopsisScreen: Missing courseId or subModuleId");
        setError("Invalid access. Missing required identifiers.");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const result = await getCourseDetails(courseId);
        // result is { success, data: { course, modules... } }
        const data = result?.data || result;

        let foundSub = null;
        let foundMod = null;
        for (const mod of data.modules) {
          const sub = mod.subModules?.find((s) => s._id === subModuleId);
          if (sub) { 
            foundSub = sub; 
            foundMod = mod;
            break; 
          }
        }

        if (foundSub) {
          setSubModule(foundSub);
          
          // Prioritize: SubModule > Module > Course
          let thumb = foundSub.thumbnail || foundMod?.thumbnail || data.course?.thumbnail;
          
          if (thumb && !thumb.startsWith('http')) {
            thumb = `${S3_BASE_URL}${thumb}`;
          }
          setActiveThumbnail(thumb);
        } else {
          setError("Sub-module not found in course data.");
        }
      } catch (err) {
        console.error("SubModuleSynopsisScreen: Failed to fetch:", err);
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

  if (error || !subModule) {
    return (
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.centerState}>
          <Text style={styles.errorText}>{error || "Sub-module not found."}</Text>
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
          <Text style={styles.backText}>{subModule.title}</Text>
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: "15%" }]} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image
            source={{ uri: activeThumbnail || "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80" }}
            style={styles.heroImage}
            contentFit="cover"
          />
        </View>

        {/* Title */}
        <Text style={styles.pageTitle}>{subModule.title}</Text>

        {/* Description paragraph */}
        {subModule.synopsis ? (
          <Text style={styles.description}>{subModule.synopsis}</Text>
        ) : subModule.description ? (
          <Text style={styles.description}>{subModule.description}</Text>
        ) : null}

        {/* What you'll learn */}
        {subModule.whatYouWillLearn?.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>What you'll learn</Text>
            <View style={styles.learnList}>
              {subModule.whatYouWillLearn.map((item, i) => (
                <View key={i} style={styles.learnRow}>
                  <Image
                    source={require("../../../../assets/svgs/check-circle.svg")}
                    style={styles.checkIcon}
                    contentFit="contain"
                  />
                  <Text style={styles.learnText}>{item}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* Time Commitment section */}
        {subModule.timeCommitment && (
          <>
            <Text style={styles.sectionTitle}>Time Commitment</Text>
            <View style={styles.durationRow}>
              <Image
                source={require("../../../../assets/svgs/clock.svg")}
                style={styles.clockIcon}
                contentFit="contain"
              />
              <Text style={styles.durationText}>{subModule.timeCommitment}</Text>
            </View>
          </>
        )}
      </ScrollView>

      {/* Bottom CTA */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
      >
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() =>
            router.push({
              pathname: "/(main)/course/sub-module/synopsis-video",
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
    fontSize: 30,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 22,
    marginBottom: 50,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
    marginBottom: 14,
  },
  learnList: {
    gap: 12,
    marginBottom: 50,
  },
  learnRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkIcon: {
    width: 22,
    height: 22,
  },
  learnText: {
    flex: 1,
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },
  durationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 24,
  },
  clockIcon: {
    width: 20,
    height: 20,
  },
  durationText: {
    fontSize: 20,
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
    fontWeight: "600",
  },
  bottomBar: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.lighter,
  },
  nextBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  nextBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
