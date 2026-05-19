import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../../components/CustomImage";
import { useRouter, useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";
import { colors } from "../../../../constants/color";
import { fonts } from "../../../../constants/font";
import { BannerCarousel } from "../../../../components/home/BannerCarousel";
import { CourseCard } from "../../../../components/home/CourseCard";
import { ExpertCard } from "../../../../components/home/ExpertCard";
import { NannyCard } from "../../../../components/home/NannyCard";

export default function HomeScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const handleOpenDrawer = () => {
    navigation.dispatch(DrawerActions.toggleDrawer());
  };

  const handleOpenNotifications = () => {
    router.push("/(main)/notifications");
  };

  const featuredCourses = [
    {
      id: "1",
      title: "Cognitive Development",
      description: "Enhance your child's thinking and problem solving skills.",
      rating: "4.8",
      reviews: "1.2k",
    },
    {
      id: "2",
      title: "Sensory Activities",
      description: "Explore creative ways to stimulate your child's senses.",
      rating: "4.9",
      reviews: "850",
    },
    {
      id: "3",
      title: "Emotional Intelligence",
      description:
        "Help your child understand and manage emotions effectively.",
      rating: "4.7",
      reviews: "1.5k",
    },
    {
      id: "4",
      title: "Language & Speech",
      description: "Boost communication skills with guided exercises.",
      rating: "4.6",
      reviews: "920",
    },
  ];

  const trendingCourses = [
    {
      id: "t1",
      title: "Advanced Parenting",
      description: "Effective communication and bonding techniques.",
      rating: "4.9",
      reviews: "2.1k",
    },
    {
      id: "t2",
      title: "Newborn Care Basics",
      description: "Essential routines and sleep training for infants.",
      rating: "4.8",
      reviews: "1.8k",
    },
    {
      id: "t3",
      title: "Positive Discipline",
      description: "Guiding children with respect and understanding.",
      rating: "4.7",
      reviews: "950",
    },
  ];

  const experts = [
    {
      id: "1",
      name: "Dr. Sarah James",
      description: "Child Psychologist",
      type: "expert",
    },
    {
      id: "2",
      name: "Emily Clark",
      description: "Pediatric Specialist",
      type: "expert",
    },
    {
      id: "3",
      name: "Michael Brown",
      description: "Development Coach",
      type: "expert",
    },
    {
      id: "4",
      name: "Linda Wilson",
      description: "Speech Therapist",
      type: "expert",
    },
  ];

  const nannies = [
    {
      id: "1",
      name: "Jessica Miller",
      description: "Certified Nanny",
      type: "nanny",
    },
    {
      id: "2",
      name: "Sophie Taylor",
      description: "Infant Care Specialist",
      type: "nanny",
    },
    {
      id: "3",
      name: "Emma Watson",
      description: "Newborn Care",
      type: "nanny",
    },
    {
      id: "4",
      name: "Olivia Jones",
      description: "Night Nanny",
      type: "nanny",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton} onPress={handleOpenDrawer}>
          <Image
            source={require("../../../../assets/icons/menu.svg")}
            style={styles.headerIcon}
            contentFit="contain"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Hey Shishu</Text>

        <TouchableOpacity
          style={styles.notificationCircle}
          onPress={handleOpenNotifications}
        >
          <Image
            source={require("../../../../assets/icons/notification.svg")}
            style={styles.headerIcon}
            contentFit="contain"
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Image
              source={require("../../../../assets/icons/search.svg")}
              style={styles.searchIcon}
              contentFit="contain"
            />
            <TextInput
              placeholder="Search..."
              style={styles.searchInput}
              placeholderTextColor={colors.gray}
            />
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => router.push("/(main)/home/filter")}
            >
              <Image
                source={require("../../../../assets/icons/filter.svg")}
                style={styles.filterIcon}
                contentFit="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Live Webinar</Text>
          <TouchableOpacity style={styles.seeAllButton}>
            <Text style={styles.seeAllText}>See all</Text>
            <Image
              source={require("../../../../assets/icons/right arrow.svg")}
              style={styles.seeAllIcon}
              contentFit="contain"
            />
          </TouchableOpacity>
        </View>

        <BannerCarousel />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Courses</Text>
          <TouchableOpacity style={styles.seeAllButton}>
            <Text style={styles.seeAllText}>See all</Text>
            <Image
              source={require("../../../../assets/icons/right arrow.svg")}
              style={styles.seeAllIcon}
              contentFit="contain"
            />
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalScroll}
        >
          {featuredCourses.map((course) => (
            <CourseCard
              key={course.id}
              {...course}
              onPress={() => router.push("/(main)/course/submodules")}
            />
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Experts</Text>
          <TouchableOpacity style={styles.seeAllButton}>
            <Text style={styles.seeAllText}>See all</Text>
            <Image
              source={require("../../../../assets/icons/right arrow.svg")}
              style={styles.seeAllIcon}
              contentFit="contain"
            />
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalScroll}
        >
          {experts.map((expert) => (
            <ExpertCard key={expert.id} {...expert} />
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Trending courses</Text>
          <TouchableOpacity style={styles.seeAllButton}>
            <Text style={styles.seeAllText}>See all</Text>
            <Image
              source={require("../../../../assets/icons/right arrow.svg")}
              style={styles.seeAllIcon}
              contentFit="contain"
            />
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalScroll}
        >
          {trendingCourses.map((course) => (
            <CourseCard
              key={course.id}
              {...course}
              onPress={() => router.push("/(main)/course/submodules")}
            />
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Nannies</Text>
          <TouchableOpacity style={styles.seeAllButton}>
            <Text style={styles.seeAllText}>See all</Text>
            <Image
              source={require("../../../../assets/icons/right arrow.svg")}
              style={styles.seeAllIcon}
              contentFit="contain"
            />
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalScroll}
        >
          {nannies.map((nanny) => (
            <NannyCard
              key={nanny.id}
              {...nanny}
              onPress={() =>
                router.push({
                  pathname: "/(main)/nanny/detail",
                  params: { name: nanny.name, description: nanny.description },
                })
              }
            />
          ))}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: colors.background,
  },
  headerTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 24,
    color: colors.primary,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  notificationCircle: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerIcon: {
    width: 24,
    height: 24,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginVertical: 15,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 55,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
  },
  filterButton: {
    padding: 10,
  },
  filterIcon: {
    width: 20,
    height: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 20,
    color: colors.primary,
  },
  seeAllButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  seeAllText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: colors.primary,
    marginRight: 5,
    fontWeight: "bold",
  },
  seeAllIcon: {
    width: 12,
    height: 12,
  },
  horizontalScroll: {
    paddingLeft: 20,
  },
});
