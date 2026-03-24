import React, { useState, useEffect } from "react";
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
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { getCourseDetails } from "../../../src/services/courseService";

export default function SynopsisScreen() {
  const insets = useSafeAreaInsets();
  const { courseId, moduleId } = useLocalSearchParams();

  const [moduleData, setModuleData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!courseId || !moduleId) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const result = await getCourseDetails(courseId);
        // api.get returns response.data, so result is { success, data }
        const data = result?.data || result;
        const mod = data.modules?.find((m) => m._id === moduleId);
        setModuleData(mod || null);
      } catch (err) {
        console.error("SynopsisScreen: Failed to fetch:", err);
        setError("Failed to load synopsis");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [courseId, moduleId]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (!moduleData) {
    return (
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.centerState}>
          <Text style={styles.errorText}>{error || "Module not found."}</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Process gain items: split by newline if string, or use as is if already array
  const gainItems = typeof moduleData.whatYouWillGain === 'string' 
    ? moduleData.whatYouWillGain.split('\n').filter(i => i.trim() !== '')
    : moduleData.whatYouWillGain || [];

  const whyItems = moduleData.problemThisSolves || [];

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Image
            source={require("../../../assets/svgs/back-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
          <Text style={styles.backText}>{moduleData.title}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Main Title */}
        <Text style={styles.mainTitle}>{moduleData.about || "What is this module about?"}</Text>

        {/* Intro paragraph */}
        {moduleData.summary ? (
          <Text style={styles.introParagraph}>
            {moduleData.summary}
          </Text>
        ) : null}

        {/* Section: Why this matters */}
        <Text style={styles.sectionTitle}>Why this matters right now</Text>
        {moduleData.whyItMatters ? (
          <Text style={styles.sectionSubtitle}>
            {moduleData.whyItMatters}
          </Text>
        ) : null}
        
        {whyItems.length > 0 && (
          <View style={styles.bulletList}>
            {whyItems.map((item, i) => (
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
        )}

        {/* Section: What you will gain */}
        <Text style={styles.sectionTitle}>What you will gain</Text>
        {gainItems.length > 0 ? (
          <View style={styles.bulletList}>
            {gainItems.map((item, i) => (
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
        ) : (
          <Text style={styles.sectionSubtitle}>No gain items listed yet.</Text>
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
          style={styles.watchBtn}
          onPress={() => router.push({
            pathname: "/(main)/course/playing",
            params: { courseId, moduleId }
          })}
        >
          <Text style={styles.watchBtnText}>Watch First Video</Text>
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

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  mainTitle: {
    fontSize: 25,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    lineHeight: 34,
    marginBottom: 14,
  },
  introParagraph: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 22,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 12,
  },
  bulletList: {
    marginBottom: 24,
    gap: 10,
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
  watchBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  watchBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
