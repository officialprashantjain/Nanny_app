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
import CustomVideoPlayer from "../../../../src/components/CustomVideoPlayer";
import { getCourseDetails } from "../../../../src/services/courseService";
import { S3_BASE_URL } from "../../../../src/constants/config";

const { width } = Dimensions.get("window");

export default function SynopsisVideoScreen() {
  const insets = useSafeAreaInsets();
  const { courseId, moduleId, subModuleId } = useLocalSearchParams();

  const [subModule, setSubModule] = useState(null);
  const [activeThumbnail, setActiveThumbnail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("SynopsisVideoScreen: params:", { courseId, moduleId, subModuleId });
    const fetchData = async () => {
      if (!courseId || !subModuleId) {
        console.warn("SynopsisVideoScreen: Missing IDs");
        setError("Invalid access. Missing identifiers.");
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
          setError("Video content not found.");
        }
      } catch (err) {
        console.error("SynopsisVideoScreen: Failed to fetch:", err);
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
          <Text style={styles.errorText}>{error || "Content not found."}</Text>
        </View>
      </SafeAreaView>
    );
  }

  const mainVideo = subModule.mainVideo;
  const problemItems = subModule.extraContents?.reflectionQuestions ?? [];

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
        <View style={[styles.progressBarFill, { width: "25%" }]} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Video Player */}
        <CustomVideoPlayer
          style={styles.videoThumb}
          videoUrl={mainVideo?.url || null}
          poster={activeThumbnail}
        />

        {/* Section Title */}
        {mainVideo?.title ? (
          <Text style={styles.sectionTitle}>{mainVideo.title}</Text>
        ) : (
          <Text style={styles.sectionTitle}>{subModule.title}</Text>
        )}

        {/* Duration row */}
        {mainVideo?.durationText ? (
          <View style={styles.durationRow}>
            <Image
              source={require("../../../../assets/svgs/clock.svg")}
              style={styles.clockIcon}
              contentFit="contain"
            />
            <Text style={styles.durationText}>{mainVideo.durationText}</Text>
          </View>
        ) : null}

        {/* Problem / Reflection items */}
        {problemItems.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Reflection Points</Text>
            <View style={styles.bulletList}>
              {problemItems.map((item, i) => (
                <View key={i} style={styles.bulletRow}>
                  <Image
                    source={require("../../../../assets/svgs/pointer.svg")}
                    style={styles.pointerIcon}
                    contentFit="contain"
                  />
                  <Text style={styles.bulletText}>{item}</Text>
                </View>
              ))}
            </View>
          </>
        )}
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
              pathname: "/(main)/course/sub-module/video-collection",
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
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 30,
  },
  videoThumb: {
    width: "100%",
    height: 180,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 8,
  },
  durationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 20,
  },
  clockIcon: {
    width: 20,
    height: 20,
  },
  durationText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    fontWeight: "600",
  },
  bulletList: {
    gap: 10,
    marginBottom: 20,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  pointerIcon: {
    width: 8,
    height: 8,
    marginTop: 7,
  },
  bulletText: {
    flex: 1,
    fontSize: 15,
    color: Colors.neutral.medium,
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
