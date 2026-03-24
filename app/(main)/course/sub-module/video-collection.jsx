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
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";
import { StatusBar } from "expo-status-bar";
import CustomVideoPlayer from "../../../../src/components/CustomVideoPlayer";
import { getCourseDetails } from "../../../../src/services/courseService";
import { S3_BASE_URL } from "../../../../src/constants/config";

const { width } = Dimensions.get("window");

export default function VideoCollectionScreen() {
  const insets = useSafeAreaInsets();
  const { courseId, moduleId, subModuleId } = useLocalSearchParams();

  const [subModule, setSubModule] = useState(null);
  const [courseThumbnail, setCourseThumbnail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVideoUrl, setSelectedVideoUrl] = useState(null);
  const [selectedVideoTitle, setSelectedVideoTitle] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      if (!courseId || !subModuleId) {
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
          setSubModule(found);
        } else {
          setError("Video collection not found.");
        }
      } catch (err) {
        console.error("VideoCollectionScreen: Failed to fetch:", err);
        setError("Failed to load videos. Please try again.");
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

  const videoCollection = subModule.videoCollection ?? [];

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
        <View style={[styles.progressBarFill, { width: "40%" }]} />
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

        {/* Section Title */}
        <View style={{ paddingHorizontal: 16 }}>
          <Text style={styles.sectionTitle}>Video Collection</Text>
          <Text style={styles.sectionDesc}>
            Explore a curated set of expert-led videos to deepen understanding and
            apply what you've learned in real-life situations.
          </Text>
        </View>

        {/* Video List Items */}
        <View style={{ paddingHorizontal: 16 }}>
          {videoCollection.length > 0 ? (
            videoCollection.map((item, index) => (
              <TouchableOpacity
                key={item._id ?? index}
                style={styles.videoRow}
                onPress={() => {
                  setSelectedVideoUrl(item.videoUrl);
                  setSelectedVideoTitle(item.title);
                }}
              >
                <View style={styles.videoAvatar}>
                  <Ionicons name="play-circle" size={32} color={Colors.primary} />
                </View>
                <View style={styles.videoTextBlock}>
                  <Text style={styles.videoTitle}>{item.title}</Text>
                  {item.description ? (
                    <Text style={styles.videoSubtitle}>{item.description}</Text>
                  ) : null}
                  {item.durationText ? (
                    <Text style={styles.videoDuration}>{item.durationText}</Text>
                  ) : null}
                </View>
                <Image
                  source={require("../../../../assets/svgs/play-button.svg")}
                  style={styles.playSmall}
                  contentFit="contain"
                />
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.emptyText}>No videos available.</Text>
          )}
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
              pathname: "/(main)/course/sub-module/beliefs",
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 8,
  },
  sectionDesc: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 20,
  },
  videoRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
  },
  selectedVideoRow: {
    borderColor: Colors.primary,
    backgroundColor: Colors.ui.tagBackground,
  },
  videoAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: Colors.ui.tagBackground,
    justifyContent: "center",
    alignItems: "center",
  },
  videoTextBlock: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  videoSubtitle: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    marginTop: 2,
  },
  videoDuration: {
    fontSize: 11,
    color: Colors.primary,
    fontFamily: Fonts.regular,
    fontWeight: "600",
    marginTop: 3,
  },
  playSmall: {
    width: 24,
    height: 24,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    textAlign: "center",
    marginVertical: 30,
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
  videoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  videoOverlayContent: {
    width: "100%",
    backgroundColor: "#000",
  },
  overlayHeader: {
     flexDirection: 'row',
     alignItems: 'center',
     justifyContent: 'space-between',
     padding: 16,
     backgroundColor: 'rgba(0,0,0,0.5)'
  },
  overlayTitle: {
    flex: 1,
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
    marginRight: 10,
  },
  overlayPlayer: {
     width: width,
     height: 250,
  }
});
