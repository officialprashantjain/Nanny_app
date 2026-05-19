import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Animated,
  Dimensions,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

if (Platform.OS === "android") {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

const { width, height } = Dimensions.get("window");

export default function CourseDetailScreen() {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [selectedModuleForOverlay, setSelectedModuleForOverlay] =
    useState(null);
  const [expandedModule, setExpandedModule] = useState(null);
  const sidebarAnim = useRef(new Animated.Value(width)).current;

  const toggleSidebar = () => {
    if (isSidebarOpen) {
      Animated.timing(sidebarAnim, {
        toValue: width,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setIsSidebarOpen(false));
    } else {
      setIsSidebarOpen(true);
      Animated.timing(sidebarAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };

  const toggleModule = (id) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedModule(expandedModule === id ? null : id);
  };

  const modules = [
    {
      id: "1",
      title: "Cognitive Development",
      description:
        "Explore the foundations of early childhood cognitive milestones and effective stimulation techniques.",
      progress: 42,
      week: "Week 1",
      duration: "45 Mins",
      lessonsCount: "12 Lessons",
    },
    {
      id: "2",
      title: "Sensory Activities",
      description:
        "Practical guide to sensory play and its role in neurological development for toddlers.",
      progress: 84,
      week: "Week 2",
      duration: "30 Mins",
      lessonsCount: "8 Lessons",
    },
    {
      id: "3",
      title: "Basic Care",
      description:
        "Essential care routines, nutrition, and safety protocols for nannies and parents.",
      progress: 100,
      week: "Week 3",
      duration: "60 Mins",
      lessonsCount: "15 Lessons",
    },
    {
      id: "4",
      title: "Behavior Management",
      description:
        "Positive reinforcement techniques and understanding toddler behavior patterns.",
      progress: 0,
      week: "Week 4",
      duration: "40 Mins",
      lessonsCount: "10 Lessons",
    },
  ];

  return (
    <View style={styles.container}>
      {/* Gradient Header */}
      <LinearGradient
        colors={["#19A3F0", "#06B6D4"]}
        locations={[0, 0.72]}
        style={styles.header}
      />

      <SafeAreaView edges={["top"]} style={styles.headerContentWrapper}>
        <View style={styles.headerContent}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 1 }}>
            <TouchableOpacity
              onPress={() => router.replace("/(main)/home")}
              style={styles.backButton}
            >
              <Image
                source={require("../../../assets/icons/backbutton-white.svg")}
                style={styles.backIcon}
                tintColor={colors.white}
              />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>About Course</Text>
          </View>
          <TouchableOpacity onPress={toggleSidebar} style={styles.menuButton}>
            <Image
              source={require("../../../assets/icons/menu-white.svg")}
              style={styles.menuIcon}
              tintColor={colors.white}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Centered Course Image - Half on Header */}
        <View style={styles.bannerWrapper}>
          <Image
            source={require("../../../assets/icons/quotients.svg")}
            style={styles.bannerImage}
            contentFit="cover"
          />
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.courseTitle}>The 12 Quotients Model</Text>

          <View style={styles.journeyHeader}>
            <Text style={styles.journeyTitle}>Your Learning Journey</Text>
          </View>

          {/* Stats Grid 2x2 */}
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>42</Text>
              <Text style={styles.statLab}>Sessions completed</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>3/4</Text>
              <Text style={styles.statLab}>Module Started</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>12</Text>
              <Text style={styles.statLab}>Days Streak</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>84%</Text>
              <Text style={styles.statLab}>Average Score</Text>
            </View>
          </View>
        </View>

        <View style={styles.modulesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Learning Modules</Text>
            <Text style={styles.sectionSubtitle}>
              4 modules · Flexible pacing · Expert-guided content
            </Text>
          </View>

          {modules.map((module) => (
            <View key={module.id} style={styles.moduleCard}>
              <Text style={styles.cardTitle}>{module.title}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>
                {module.description}
              </Text>

              <View style={styles.progressRow}>
                <Text style={styles.progressLabel}>Progress</Text>
                <Text style={styles.progressPercent}>{module.progress}%</Text>
              </View>
              <View style={styles.progressTrack}>
                <View
                  style={[styles.progressBar, { width: `${module.progress}%` }]}
                />
              </View>

              <View style={styles.cardFooter}>
                <Text style={styles.weekText}>{module.week}</Text>
                <TouchableOpacity
                  style={styles.continueBtn}
                  onPress={() => router.push("/(main)/course/submodules")}
                >
                  <Text style={styles.continueBtnText}>Continue</Text>
                  <Image
                    source={require("../../../assets/icons/start-arrow.svg")}
                    style={styles.btnIcon}
                    tintColor={colors.primary}
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Right-Side Full Screen Sidebar */}
      {isSidebarOpen && (
        <Animated.View
          style={[styles.sidebar, { transform: [{ translateX: sidebarAnim }] }]}
        >
          <View style={styles.sidebarHeaderGradient}>
            <LinearGradient
              colors={["#19A3F0", "#06B6D4"]}
              style={StyleSheet.absoluteFill}
            />
            <SafeAreaView edges={["top"]} style={styles.sidebarHeaderContent}>
              <Text style={styles.sidebarHeaderText}>Module</Text>
              <TouchableOpacity onPress={toggleSidebar}>
                <Image
                  source={require("../../../assets/icons/cross-white.svg")}
                  style={styles.closeSidebarIcon}
                  tintColor={colors.white}
                />
              </TouchableOpacity>
            </SafeAreaView>
          </View>

          <ScrollView
            style={styles.sidebarScroll}
            showsVerticalScrollIndicator={false}
          >
            {modules.map((module) => (
              <View key={module.id} style={styles.sidebarModuleGroup}>
                <TouchableOpacity
                  style={styles.sidebarModuleHeader}
                  onPress={() => toggleModule(module.id)}
                >
                  <Text style={styles.sidebarModuleTitle}>{module.title}</Text>
                  <Image
                    source={require("../../../assets/icons/right arrow.svg")}
                    style={[
                      styles.dropdownIcon,
                      expandedModule === module.id && {
                        transform: [{ rotate: "90deg" }],
                      },
                    ]}
                  />
                </TouchableOpacity>

                {expandedModule === module.id && (
                  <View style={styles.moduleOptions}>
                    <TouchableOpacity
                      style={styles.optionItem}
                      onPress={() => {
                        setSelectedModuleForOverlay(module);
                        setIsOverlayOpen(true);
                        toggleSidebar();
                      }}
                    >
                      <Text style={styles.optionText}>Overview</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.optionItem}
                      onPress={() => {
                        router.push("/(main)/course/synopsis");
                        toggleSidebar();
                      }}
                    >
                      <Text style={styles.optionText}>Synopsis</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.optionItem}
                      onPress={() => {
                        router.push("/(main)/course/play");
                        toggleSidebar();
                      }}
                    >
                      <Text style={styles.optionText}>Video</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.optionItem}
                      onPress={() => {
                        router.push("/(main)/course/submodules");
                        toggleSidebar();
                      }}
                    >
                      <Text style={styles.optionText}>Sub Modules</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ))}
          </ScrollView>
        </Animated.View>
      )}

      {/* Overview Modal Overlay */}
      <Modal
        visible={isOverlayOpen}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsOverlayOpen(false)}
        statusBarTranslucent={true}
        navigationBarTranslucent={true}
      >
        <View style={styles.overlayBackdrop}>
          <TouchableOpacity
            style={styles.backdropPressable}
            activeOpacity={1}
            onPress={() => setIsOverlayOpen(false)}
          />
          <View style={styles.bottomSheet}>
            <View style={styles.bottomSheetIndicator} />

            <Text style={styles.overlayModuleTitle}>
              {selectedModuleForOverlay?.title}
            </Text>

            <View style={styles.overlayContent}>
              <Text style={styles.overlayDescription}>
                {selectedModuleForOverlay?.description}
              </Text>

              <View style={styles.infoCardRow}>
                <View style={styles.infoCard}>
                  <View style={styles.infoIconWrapper}>
                    <Image
                      source={require("../../../assets/icons/clock.svg")}
                      style={styles.infoIcon}
                      tintColor={colors.primary}
                    />
                  </View>
                  <View>
                    <Text style={styles.infoLabel}>Duration</Text>
                    <Text style={styles.infoValue}>
                      {selectedModuleForOverlay?.duration}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.infoCardRow}>
                <View style={styles.infoCard}>
                  <View style={styles.infoIconWrapper}>
                    <Image
                      source={require("../../../assets/icons/circle-tick.svg")}
                      style={styles.infoIcon}
                      tintColor={colors.primary}
                    />
                  </View>
                  <View>
                    <Text style={styles.infoLabel}>Lessons</Text>
                    <Text style={styles.infoValue}>
                      {selectedModuleForOverlay?.lessonsCount}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={styles.overlayContinueButton}
              onPress={() => {
                setIsOverlayOpen(false);
                router.push("/(main)/course/synopsis");
              }}
            >
              <Text style={styles.overlayContinueText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 220,
  },
  headerContentWrapper: {
    paddingHorizontal: 20,
    zIndex: 10,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 10,
  },
  backButton: {
    width: 30,
    height: 40,
    justifyContent: "center",
  },
  backIcon: {
    width: 14,
    height: 14,
  },
  headerTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 22,
    color: colors.white,
    fontWeight: "bold",
  },
  menuButton: {
    width: 30,
    height: 40,
    justifyContent: "center",
    alignItems: "flex-end",
  },
  menuIcon: {
    width: 24,
    height: 24,
  },
  scrollContent: {
    paddingTop: 40,
    paddingBottom: 40,
  },
  bannerWrapper: {
    alignItems: "center",
    paddingHorizontal: 40,
    zIndex: 5,
  },
  bannerImage: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderColor: colors.white,
    borderWidth: 10,
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingTop: 40,
    marginTop: -40,
  },
  courseTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 24,
    color: colors.primary,
    marginBottom: 20,
    marginTop: 30,
  },
  journeyHeader: {
    marginBottom: 15,
  },
  journeyTitle: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "700",
    color: colors.description,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
  },
  statBox: {
    width: "48%",
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  statVal: {
    fontFamily: fonts.rubik,
    fontSize: 18,
    fontWeight: "800",
    color: colors.primary,
  },
  statLab: {
    fontFamily: fonts.rubik,
    fontSize: 10,
    color: colors.description,
    opacity: 0.6,
    marginTop: 4,
  },
  modulesSection: {
    paddingHorizontal: 20,
    marginTop: 30,
  },
  sectionHeader: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 20,
    color: colors.primary,
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    opacity: 0.6,
  },
  moduleCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardTitle: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "700",
    color: colors.description,
    marginBottom: 8,
  },
  cardDesc: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    opacity: 0.6,
    lineHeight: 18,
    marginBottom: 15,
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  progressLabel: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    fontWeight: "700",
  },
  progressPercent: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.primary,
    fontWeight: "700",
  },
  progressTrack: {
    height: 6,
    backgroundColor: "#F0F4F4",
    borderRadius: 3,
    marginBottom: 15,
  },
  progressBar: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  weekText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    opacity: 0.5,
  },
  continueBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
  },
  continueBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: colors.primary,
    fontWeight: "bold",
    marginRight: 6,
  },
  btnIcon: {
    width: 12,
    height: 12,
  },
  sidebar: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 0,
    width: width,
    backgroundColor: colors.background,
    zIndex: 1000,
  },
  sidebarHeaderGradient: {
    height: height * 0.2, // 20% of screen top
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  sidebarHeaderContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sidebarHeaderText: {
    fontFamily: fonts.rubik,
    fontSize: 24,
    color: colors.white,
    fontWeight: "900",
  },
  closeSidebarIcon: {
    width: 24,
    height: 24,
    transform: [{ rotate: "180deg" }], // Cross effect using left arrow or just use X
  },
  sidebarScroll: {
    flex: 1,
    padding: 20,
  },
  sidebarModuleGroup: {
    backgroundColor: colors.white,
    borderRadius: 15,
    marginBottom: 10,
    overflow: "hidden",
  },
  sidebarModuleHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
  },
  sidebarModuleTitle: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "700",
    color: colors.description,
  },
  dropdownIcon: {
    width: 14,
    height: 14,
    opacity: 0.5,
  },
  moduleOptions: {
    paddingHorizontal: 15,
    paddingBottom: 15,
    borderTopWidth: 1,
    borderTopColor: "#F0F4F4",
  },
  optionItem: {
    paddingVertical: 12,
  },
  optionText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    opacity: 0.8,
  },
  overlayBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  backdropPressable: {
    ...StyleSheet.absoluteFillObject,
  },
  bottomSheet: {
    width: "100%",
    backgroundColor: colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    paddingTop: 15,
    minHeight: height * 0.45,
  },
  bottomSheetIndicator: {
    width: 40,
    height: 4,
    backgroundColor: "#E5E7EB",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 20,
  },
  overlayModuleTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 24,
    color: colors.description,
    marginBottom: 15,
  },
  overlayContent: {
    flexShrink: 1,
  },
  overlayDescription: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "800",
    color: colors.description,
    lineHeight: 22,
    marginBottom: 50,
  },
  infoCardRow: {
    marginBottom: 20,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  infoIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E0F2FE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  infoIcon: {
    width: 20,
    height: 20,
  },
  infoLabel: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    opacity: 0.5,
  },
  infoValue: {
    fontFamily: fonts.rubik,
    fontSize: 18,
    fontWeight: "700",
    color: colors.description,
  },
  overlayContinueButton: {
    backgroundColor: colors.secondary,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 18,
    borderRadius: 30,
    marginBottom: 60,
    marginTop: 50,
  },
  overlayContinueText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
    marginRight: 10,
  },
  continueArrowIcon: {
    width: 14,
    height: 14,
  },
});
