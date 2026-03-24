import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Dimensions,
  ActivityIndicator,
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



export default function DailyPracticeScreen() {
  const insets = useSafeAreaInsets();
  const { courseId, moduleId, subModuleId } = useLocalSearchParams();

  const [subModule, setSubModule] = useState(null);
  const [courseThumbnail, setCourseThumbnail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("DailyPracticeScreen: params:", { courseId, moduleId, subModuleId });
    const fetchData = async () => {
      if (!courseId || !subModuleId) {
        console.warn("DailyPracticeScreen: Missing IDs");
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
          setError("Activities not found.");
        }
      } catch (err) {
        console.error("DailyPracticeScreen: Failed to fetch:", err);
        setError("Failed to load activities. Please try again.");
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

  const activities = subModule.extraContents?.activities ?? [];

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
        <View style={[styles.progressBarFill, { width: "80%" }]} />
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

        <Text style={styles.pageTitle}>Practical Activities</Text>
        <Text style={styles.pageDesc}>
          Practical activities you can start today to help support your child's
          development in meaningful, everyday moments.
        </Text>

        {/* Practice Cards */}
        {activities.map((item, index) => (
          <View key={item._id ?? index} style={styles.card}>
            <View style={styles.cardLeft}>
              <View style={styles.iconWrapper}>
                <Image
                  source={require("../../../../assets/svgs/expert.svg")}
                  style={styles.cardIcon}
                  contentFit="contain"
                  tintColor={Colors.primary}
                />
              </View>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.description}</Text>
                {item.ageGroup ? (
                   <View style={styles.tagBadge}>
                     <Text style={styles.tagText}>{item.ageGroup}</Text>
                   </View>
                ) : null}
              </View>
            </View>
          </View>
        ))}
        {activities.length === 0 && (
          <Text style={styles.emptyText}>No activities available for this submodule.</Text>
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
              pathname: "/(main)/course/sub-module/nature-walk",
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
  errorText: {
    fontSize: 14,
    color: Colors.ui.red,
    fontFamily: Fonts.regular,
    textAlign: "center",
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    textAlign: "center",
    marginTop: 40,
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
    marginBottom: 24,
  },
  card: {
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
  },
  cardLeft: {
    flexDirection: "row",
    gap: 14,
    alignItems: "flex-start",
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.ui.tagBackground,
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  cardIcon: {
    width: 22,
    height: 22,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  cardSubtitle: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 18,
    marginTop: 4,
    marginBottom: 8,
  },
  tagBadge: {
    alignSelf: "flex-start",
    backgroundColor: Colors.ui.tagBackground,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  tagText: {
    fontSize: 11,
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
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
