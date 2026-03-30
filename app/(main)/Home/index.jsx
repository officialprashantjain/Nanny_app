import React, { useRef, useState } from "react";
import { Image } from "expo-image";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
  Dimensions,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import SectionHeader from "../../../src/components/home/SectionHeader";
import WebinarCard from "../../../src/components/home/WebinarCard";
import CourseCard from "../../../src/components/home/CourseCard";
import ExpertCard from "../../../src/components/home/ExpertCard";
import DrawerContent from "../menu_drawer/_DrawerContent";
import { Modal, ActivityIndicator } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { getAllCourses } from "../../../src/services/courseService";
import { getCounselorCategories } from "../../../src/services/counselorService";
import AccessBlockedModal from "../../../src/components/subscription/AccessBlockedModal";
import CounselorCategoryCard from "../../../src/components/home/CounselorCategoryCard";
import { clearUser } from "../../../src/redux/slices/userSlice";

// ─── Data ─────────────────────────────────────────────────────────────────────

const WEBINARS = [
  {
    id: "1",
    title: "Understanding\nYour Child's\nEmotions",
    available: "Available to All",
    time: "7:00 PM",
    day: "Fri, Mar",
    hosts: [{}, {}],
  },
  {
    id: "2",
    title: "Building Strong\nParent-Child\nBonds",
    available: "Available to All",
    time: "5:00 PM",
    day: "Sat, Mar",
    hosts: [{}, {}],
  },
  {
    id: "3",
    title: "Nurturing Early\nCognitive\nGrowth",
    available: "Available to All",
    time: "6:30 PM",
    day: "Sun, Mar",
    hosts: [{}, {}],
  },
];

const EXPERTS = [
  {
    id: "1",
    name: "Dr. Albert Flores",
    role: "Child Psychologist · 5–12 yrs",
  },
  {
    id: "2",
    name: "Darrell Steward",
    role: "Learning Coach · Grades 3–8",
  },
  {
    id: "3",
    name: "Dr. Albert Flores",
    role: "Child Psychologist · 2–6 yrs",
  },
];

// ─── Dot Indicator ─────────────────────────────────────────────────────────────

const DotIndicator = ({ count, activeIndex }) => (
  <View style={dotStyles.row}>
    {Array.from({ length: count }).map((_, i) => (
      <View
        key={i}
        style={[
          dotStyles.dot,
          i === activeIndex ? dotStyles.activeDot : dotStyles.inactiveDot,
        ]}
      />
    ))}
  </View>
);

const dotStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 5,
    marginTop: 10,
  },
  dot: { height: 6, borderRadius: 3 },
  activeDot: { width: 20, backgroundColor: Colors.primary },
  inactiveDot: { width: 6, backgroundColor: "#D1D5DB" },
});

// ─── Main Screen ───────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const flatListRef = useRef(null);
  const [activeWebinarIndex, setActiveWebinarIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDrawerVisible, setDrawerVisible] = useState(false);
  const [courses, setCourses] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [coursesError, setCoursesError] = useState(null);
  const [counselorCategories, setCounselorCategories] = useState([]);
  const { selectedPlans } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCoursePlans, setSelectedCoursePlans] = useState([]);

  const fetchCounselorCategories = async () => {
    try {
      const result = await getCounselorCategories();
      const data =
        result?.data?.data?.categories || result?.data?.categories || [];
      setCounselorCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Home: fetchCounselorCategories error:", err);
    }
  };

  const fetchCourses = async () => {
    try {
      setCoursesLoading(true);
      setCoursesError(null);

      // api.js interceptor attaches token automatically — no manual getToken() needed
      const result = await getAllCourses();
      // getAllCourses returns response.data directly (already unwrapped by api.js)
      // Backend returns { success: true, data: [...] }, so we read result.data
      const data = result?.data ?? result;
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      // The 401 interceptor in api.js already handles session expiry globally.
      // We only need to capture non-auth errors here for display.
      const errMsg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        err?.message ||
        "Failed to load courses.";
      console.error("Home: fetchCourses error:", errMsg);
      setCoursesError(errMsg);
    } finally {
      setCoursesLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    fetchCourses();
  }, []);

  // ─── Fetch Courses ───
  React.useEffect(() => {
    fetchCourses();
    fetchCounselorCategories();
  }, [selectedPlans]);

  // ─── Auto-play Carousel ───
  React.useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (activeWebinarIndex + 1) % WEBINARS.length;
      flatListRef.current?.scrollToOffset({
        offset: nextIndex * 314,
        animated: true,
      });
      setActiveWebinarIndex(nextIndex);
    }, 3500);

    return () => clearInterval(timer);
  }, [activeWebinarIndex]);

  const handleWebinarScroll = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / 314);
    if (index !== activeWebinarIndex) {
      setActiveWebinarIndex(index);
    }
  };

  const handleCoursePress = (course) => {
    const allowedPlans = course?.accessControl?.allowedPlans || [];

    // Check access
    const hasAccess =
      allowedPlans.length === 0 ||
      allowedPlans.some((p) => {
        const planName = (typeof p === "string" ? p : p?.name)?.toLowerCase();
        if (planName === "free") return true;
        return selectedPlans.some((s) => s.toLowerCase() === planName);
      });

    if (hasAccess) {
      router.push({
        pathname: "/(main)/course/detail",
        params: { courseId: course._id },
      });
    } else {
      setSelectedCoursePlans(allowedPlans);
      setModalVisible(true);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setDrawerVisible(true)}
          >
            <Image
              source={require("../../../assets/svgs/menu.svg")}
              style={styles.menuIcon}
              contentFit="contain"
            />
          </TouchableOpacity>
          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.bellWrapper}
              onPress={() => router.push("/(main)/menu_drawer/notification")}
            >
              <Image
                source={require("../../../assets/svgs/notification.svg")}
                style={styles.notificationIcon}
                contentFit="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Search Bar ── */}
        <View style={styles.searchContainer}>
          <Image
            source={require("../../../assets/svgs/search.svg")}
            style={styles.searchIcon}
            contentFit="contain"
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => router.push("/(main)/Home/filter")}
          >
            <Image
              source={require("../../../assets/svgs/adjustment.svg")}
              style={styles.filterIcon}
              contentFit="contain"
            />
          </TouchableOpacity>
        </View>

        {/* ── Live Webinar Section ── */}
        <View style={styles.section}>
          <View style={styles.sectionPadding}>
            <SectionHeader title="Live Webinar" actionLabel="See All" />
          </View>
          <FlatList
            ref={flatListRef}
            data={WEBINARS}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            onScroll={handleWebinarScroll}
            scrollEventThrottle={16}
            snapToInterval={314}
            snapToAlignment="start"
            decelerationRate="fast"
            disableIntervalMomentum={true}
            nestedScrollEnabled={true}
            renderItem={({ item }) => <WebinarCard item={item} />}
            contentContainerStyle={styles.horizontalList}
          />
          <DotIndicator
            count={WEBINARS.length}
            activeIndex={activeWebinarIndex}
          />
        </View>

        {/* ── Featured Courses Section ── */}
        <View style={styles.section}>
          <View style={styles.sectionPadding}>
            <SectionHeader
              title="Featured Courses"
              actionLabel="All Courses"
              onAction={() => router.push("/(main)/course/my_courses")}
            />
          </View>
          {coursesLoading ? (
            <ActivityIndicator
              size="small"
              color={Colors.primary}
              style={{ marginVertical: 20 }}
            />
          ) : coursesError ? (
            <Text style={styles.errorText}>
              {coursesError.includes("Session expired")
                ? "Session expired. Redirecting to login..."
                : coursesError}
            </Text>
          ) : (
            <FlatList
              data={courses.slice(0, 5)}
              keyExtractor={(item) => item._id}
              horizontal
              showsHorizontalScrollIndicator={false}
              nestedScrollEnabled={true}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleCoursePress(item)}
                  activeOpacity={1}
                  style={{ borderRadius: 14 }}
                >
                  <CourseCard item={item} />
                </TouchableOpacity>
              )}
              contentContainerStyle={styles.horizontalList}
            />
          )}
        </View>

        {/* counslars categoryes  */}
        <View style={styles.section}>
          <View style={styles.sectionPadding}>
            <SectionHeader title="Counselor Categories" actionLabel={null} />
          </View>
          <FlatList
            data={counselorCategories}
            keyExtractor={(item) => item._id}
            horizontal
            showsHorizontalScrollIndicator={false}
            nestedScrollEnabled={true}
            renderItem={({ item }) => (
              <CounselorCategoryCard
                item={item}
                onPress={() =>
                  router.push({
                    pathname: "/(main)/tutor/Live_tutor_details",
                    params: { categoryId: item._id },
                  })
                }
              />
            )}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        {/* ── Parent-Favorite Experts Section ── */}
        <View style={styles.section}>
          <View style={styles.sectionPadding}>
            <SectionHeader title="Parent-Favorite Experts" actionLabel={null} />
          </View>
          <FlatList
            data={EXPERTS}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            nestedScrollEnabled={true}
            renderItem={({ item }) => (
              <ExpertCard
                item={item}
                onPress={() => router.push("/(main)/tutor/Live_tutor_details")}
              />
            )}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        {/* ── Trending Courses Section ── */}
        <View style={[styles.section, styles.lastSection]}>
          <View style={styles.sectionPadding}>
            <SectionHeader
              title="Featured Courses"
              actionLabel="All Courses"
              onAction={() => router.push("/(main)/course/my_courses")}
            />
          </View>
          {coursesLoading ? (
            <ActivityIndicator
              size="small"
              color={Colors.primary}
              style={{ marginVertical: 20 }}
            />
          ) : coursesError ? (
            <Text style={styles.errorText}>
              {coursesError.includes("Session expired")
                ? "Session expired. Redirecting to login..."
                : coursesError}
            </Text>
          ) : (
            <FlatList
              data={courses.slice().reverse().slice(0, 5)}
              keyExtractor={(item) => item._id}
              horizontal
              showsHorizontalScrollIndicator={false}
              nestedScrollEnabled={true}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleCoursePress(item)}
                  activeOpacity={1}
                  style={{ borderRadius: 14 }}
                >
                  <CourseCard item={item} />
                </TouchableOpacity>
              )}
              contentContainerStyle={styles.horizontalList}
            />
          )}
        </View>
      </ScrollView>

      {/* ── Drawer Modal ── */}
      <Modal
        visible={isDrawerVisible}
        transparent={true}
        animationType="none"
        onRequestClose={() => setDrawerVisible(false)}
      >
        <TouchableOpacity
          style={styles.drawerOverlay}
          activeOpacity={1}
          onPress={() => setDrawerVisible(false)}
        >
          <View style={styles.drawerContainer}>
            <DrawerContent onClose={() => setDrawerVisible(false)} />
          </View>
        </TouchableOpacity>
      </Modal>

      <AccessBlockedModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        requiredPlans={selectedCoursePlans}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 14,
  },
  iconButton: {
    padding: 4,
  },
  menuIcon: {
    width: 24,
    height: 24,
  },
  notificationIcon: {
    width: 24,
    height: 24,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  bellWrapper: {
    position: "relative",
    padding: 4,
  },
  badge: {
    position: "absolute",
    top: 2,
    right: 2,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: "700",
    color: Colors.white,
  },

  // Search
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.neutral.offWhite,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 22,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
  },
  searchIcon: {
    width: 18,
    height: 18,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    paddingVertical: 0,
  },
  filterButton: {
    padding: 2,
  },
  filterIcon: {
    width: 20,
    height: 20,
  },

  // Sections
  section: {
    marginBottom: 24,
  },
  sectionPadding: {
    paddingHorizontal: 20,
  },
  lastSection: {
    marginBottom: 10,
  },
  horizontalList: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  // Drawer
  drawerOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  drawerContainer: {
    flex: 1,
    width: "75%",
    backgroundColor: "#0e1930ff",
  },
  errorText: {
    fontSize: 13,
    color: Colors.ui.red,
    textAlign: "center",
    marginVertical: 20,
    fontFamily: Fonts.regular,
    paddingHorizontal: 20,
  },
});
