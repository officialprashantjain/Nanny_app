import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { StatusBar, Platform } from "react-native";
import CustomVideoPlayer from "../../../src/components/CustomVideoPlayer";
import { getCourseDetails } from "../../../src/services/courseService";
import { S3_BASE_URL } from "../../../src/constants/config";

const { width } = Dimensions.get("window");

export default function PlayingCourseScreen() {
  const insets = useSafeAreaInsets();
  const { courseId, moduleId } = useLocalSearchParams();

  const [moduleData, setModuleData] = useState(null);
  const [courseThumbnail, setCourseThumbnail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (Platform.OS === "android") {
      StatusBar.setTranslucent(true);
      StatusBar.setBackgroundColor("transparent");
    }
  }, []);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!courseId || !moduleId) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const result = await getCourseDetails(courseId);
        // result is { success, data: { course, modules... } }
        const data = result?.data || result;
        const mod = data.modules?.find((m) => m._id === moduleId);
        setModuleData(mod || null);
        
        let thumb = data.course?.thumbnail;
        if (thumb && !thumb.startsWith('http')) {
          thumb = `${S3_BASE_URL}${thumb}`;
        }
        setCourseThumbnail(thumb);
      } catch (err) {
        console.error("PlayingCourseScreen: Failed to fetch:", err);
        setError("Failed to load video content");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [courseId, moduleId]);

  if (loading) {
    return (
      <View style={styles.centerState}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (!moduleData) {
    return (
      <View style={styles.centerState}>
        <Text style={styles.errorText}>{error || "Module not found."}</Text>
      </View>
    );
  }

  const problemItems = moduleData.problemThisSolves || [];
  let modThumbnail = moduleData.thumbnail;
  if (modThumbnail && !modThumbnail.startsWith('http')) {
    modThumbnail = `${S3_BASE_URL}${modThumbnail}`;
  }

  return (
    <SafeAreaView style={styles.container} edges={["bottom", "left", "right"]}>
      <ExpoStatusBar style="light" translucent backgroundColor="transparent" />
      {/* Back Button Overlay */}
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.absoluteBackBtn}
      >
        <Image
          source={require("../../../assets/svgs/back-arrow.svg")}
          style={styles.backIcon}
          contentFit="contain"
          tintColor={Colors.white}
        />
      </TouchableOpacity>

      {/* Video Player */}
      <CustomVideoPlayer 
        style={styles.videoPlayer} 
        videoUrl={moduleData.mainVideo?.url}
        poster={modThumbnail || courseThumbnail}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Content */}
        <Text style={styles.contentTitle}>
          {moduleData.title}
        </Text>

        {moduleData.about ? (
          <Text style={styles.contentParagraph}>
            {moduleData.about}
          </Text>
        ) : null}

        {/* Duration row */}
        {moduleData.mainVideo?.durationText ? (
          <View style={styles.durationRow}>
            <Image
              source={require("../../../assets/svgs/clock.svg")}
              style={styles.clockIcon}
              contentFit="contain"
            />
            <Text style={styles.durationText}>{moduleData.mainVideo.durationText}</Text>
          </View>
        ) : null}

        {/* Problem This Solves */}
        {problemItems.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Problem This Solves</Text>
            <View style={styles.bulletList}>
              {problemItems.map((item, i) => (
                <View key={i} style={styles.bulletRow}>
                  <Image
                    source={require("../../../assets/svgs/pointer.svg")}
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

      {/* Bottom CTA */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
      >
        <TouchableOpacity
          style={styles.exploreBtn}
          onPress={() => router.push({
            pathname: "/(main)/course/sub-module/submodules",
            params: { courseId, moduleId }
          })}
        >
          <Text style={styles.exploreBtnText}>Explore Secondary Modules</Text>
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
  videoPlayer: {
    height: 230,
  },
  absoluteBackBtn: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 100,
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 8,
    borderRadius: 20,
  },
  backIcon: {
    width: 20,
    height: 20,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  contentTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 10,
  },
  contentParagraph: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 22,
    marginBottom: 22,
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 12,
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
    width: 6,
    height: 6,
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
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.lighter,
  },
  exploreBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  exploreBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
