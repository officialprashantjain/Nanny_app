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
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { getCourseDetails, getAllCourses } from "../../../src/services/courseService";
import { S3_BASE_URL } from "../../../src/constants/config";
import { useSelector } from "react-redux";
import AccessBlockedModal from "../../../src/components/subscription/AccessBlockedModal";

const { width } = Dimensions.get("window");

const StarRating = ({ rating = 0 }) => {
  const stars = [1, 2, 3, 4, 5];
  return (
    <View style={ratingStyles.root}>
      {stars.map((s) => (
        <Ionicons
          key={s}
          name={s <= Math.floor(rating) ? "star" : "star-outline"}
          size={12}
          color="#F59E0B"
        />
      ))}
      <Text style={ratingStyles.ratingText}>{rating.toFixed(1)}</Text>
    </View>
  );
};

const ratingStyles = StyleSheet.create({
  root: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#1A1A1A",
    marginLeft: 3,
    fontFamily: Fonts.regular,
  },
});

const CourseThumbnail = ({ uri, allowedPlans = [] }) => {
  let finalUri = uri;
  if (finalUri && !finalUri.startsWith('http')) {
    finalUri = `${S3_BASE_URL}${finalUri}`;
  }

  return (
    <View style={styles.thumbnailWrapper}>
      {finalUri ? (
        <Image
          source={{ uri: finalUri }}
          style={styles.courseImage}
          contentFit="cover"
        />
      ) : (
        <View style={[styles.courseImage, styles.placeholderImage]}>
          <Ionicons name="book-outline" size={40} color={Colors.primary} />
        </View>
      )}

      {/* Plan Pills */}
      <View style={styles.pillContainer}>
        {allowedPlans.map((plan) => {
          const planName = plan.name || plan;
          if (planName.toLowerCase() === 'free') return null;
          return (
            <View 
              key={planName} 
              style={[
                styles.planPill, 
                planName.toLowerCase() === 'premium' ? styles.premiumPill : styles.proPill
              ]}
            >
              <Text style={styles.pillText}>{planName}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const MyCourseCard = ({ item, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <CourseThumbnail 
        uri={item.thumbnail} 
        allowedPlans={item.accessControl?.allowedPlans || []}
      />

      <View style={styles.infoContainer}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.title}
        </Text>
        {item.subtitle ? (
          <Text style={styles.cardDescription} numberOfLines={2}>
            {item.subtitle}
          </Text>
        ) : null}

        <StarRating rating={item.rating ?? 0} />

        <View style={styles.bottomRow}>
          <View style={styles.recommendedBadge}>
            <Text style={styles.recommendedText}>Recommended</Text>
          </View>
          <View style={styles.startBtn}>
            <Text style={styles.startBtnText}>Start</Text>
            <Ionicons name="arrow-forward" size={13} color={Colors.primary} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function MyCoursesScreen() {
  const { selectedPlans } = useSelector((state) => state.user);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [requiredPlans, setRequiredPlans] = useState([]);

  const handleCoursePress = (course) => {
    const allowedPlans = course.accessControl?.allowedPlans || [];
    
    const hasAccess = allowedPlans.length === 0 || 
      allowedPlans.some((p) => {
        const planName = (typeof p === 'string' ? p : p?.name)?.toLowerCase();
        if (planName === 'free') return true;
        return selectedPlans.some(s => s.toLowerCase() === planName);
      });

    const cid = course._id || course.id;
    if (!cid) return;

    if (hasAccess) {
      router.push({
        pathname: "/(main)/course/detail",
        params: { courseId: cid }
      });
    } else {
      setRequiredPlans(allowedPlans);
      setModalVisible(true);
    }
  };

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const result = await getAllCourses();
        // result is { success, data: [...] } due to api.js unwrapping
        const data = result?.data || result;
        setCourses(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch courses:", err);
        const errMsg = err?.response?.data?.error || err?.message || "Failed to load courses.";
        setError(errMsg);
        if (errMsg.toLowerCase().includes("session expired") || errMsg.toLowerCase().includes("log in again")) {
          // Redirect to login if session expired
          setTimeout(() => {
            router.replace("/(auth)/signup/enter-phone");
          }, 1500);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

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
          <Text style={styles.backText}>My Courses</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : error ? (
        <View style={styles.centerState}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.screenTitle}>My Courses</Text>
          <View style={styles.listContainer}>
            {courses.map((item) => (
              <MyCourseCard 
                key={item._id} 
                item={item} 
                onPress={() => handleCoursePress(item)}
              />
            ))}
          </View>
          {courses.length === 0 && (
            <Text style={styles.emptyText}>No courses available.</Text>
          )}
        </ScrollView>
      )}

      <AccessBlockedModal 
        visible={modalVisible} 
        onClose={() => setModalVisible(false)} 
        requiredPlans={requiredPlans}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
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
    paddingTop: 10,
    paddingBottom: 30,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 20,
  },
  listContainer: {
    gap: 16,
  },
  card: {
    width: "100%",
    borderRadius: 14,
    backgroundColor: "#FFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  thumbnailWrapper: {
    position: 'relative',
    width: '100%',
    height: 150,
  },
  courseImage: {
    width: "100%",
    height: "100%",
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  placeholderImage: {
    backgroundColor: Colors.ui.tagBackground,
    justifyContent: "center",
    alignItems: "center",
  },
  pillContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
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
  infoContainer: {
    padding: 12,
    gap: 6,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1A1A1A",
    fontFamily: Fonts.regular,
  },
  cardDescription: {
    fontSize: 12,
    color: "#6B7280",
    lineHeight: 16,
    fontFamily: Fonts.regular,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },
  recommendedBadge: {
    backgroundColor: "#E8F4F1",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  recommendedText: {
    fontSize: 10,
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
  startBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  startBtnText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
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
});
