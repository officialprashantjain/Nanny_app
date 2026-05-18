import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../../constants/color";
import { fonts } from "../../../../constants/font";
import { RangeSlider } from "../../../../components/RangeSlider";

export default function FilterScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("experts");
  const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // States for dynamic selections
  const [specialization, setSpecialization] = useState(
    getRandom(["Pediatrics", "Tutors", "Caregiver"]),
  );
  const [availability, setAvailability] = useState(
    getRandom([
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ]),
  );
  const [timeSlots, setTimeSlots] = useState(
    getRandom(["Morning", "Afternoon", "Evening"]),
  );
  const [experience, setExperience] = useState(
    getRandom(["1-3 Years", "3-5 Years", "5-8 Years", "8+ Years"]),
  );
  const [serviceType, setServiceType] = useState(
    getRandom(["Home Visit", "Online", "Clinic"]),
  );
  const [rating, setRating] = useState(Math.floor(Math.random() * 5) + 1);
  const [category, setCategory] = useState(
    getRandom(["Health", "Education", "Activity", "Nutrition", "Psychology"]),
  );
  const [difficulty, setDifficulty] = useState(
    getRandom(["Beginner", "Intermediate", "Advanced", "Expert"]),
  );
  const [duration, setDuration] = useState(
    getRandom(["1-4 weeks", "1-3 months", "3-6 months", "6+ months"]),
  );
  const [released, setReleased] = useState(
    getRandom(["Newest", "Oldest", "Last 30 days", "Last 6 months"]),
  );

  const FilterSection = ({ title, children }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );

  const ChipGroup = ({ items, selected, onSelect, horizontal = false }) => (
    <View style={horizontal ? styles.chipGroupHorizontal : styles.chipGroup}>
      {horizontal ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10 }}
        >
          {items.map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.chip, selected === item && styles.chipSelected]}
              onPress={() => onSelect(item)}
            >
              <Text
                style={[
                  styles.chipText,
                  selected === item && styles.chipTextSelected,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        items.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.chip, selected === item && styles.chipSelected]}
            onPress={() => onSelect(item)}
          >
            <Text
              style={[
                styles.chipText,
                selected === item && styles.chipTextSelected,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))
      )}
    </View>
  );

  const Dropdown = ({ title, options, selected, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <View style={styles.dropdownContainer}>
        <TouchableOpacity
          style={styles.dropdownHeader}
          onPress={() => setIsOpen(!isOpen)}
        >
          <Text style={styles.dropdownText}>
            {selected || `Select ${title}`}
          </Text>
          <Image
            source={require("../../../../assets/icons/right arrow.svg")}
            style={[
              styles.dropdownIcon,
              { transform: [{ rotate: isOpen ? "270deg" : "90deg" }] },
            ]}
            contentFit="contain"
          />
        </TouchableOpacity>
        {isOpen && (
          <View style={styles.dropdownList}>
            {options.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.dropdownItem}
                onPress={() => {
                  onSelect(option);
                  setIsOpen(false);
                }}
              >
                <Text style={styles.dropdownItemText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    );
  };

  const StarRating = ({ rating, onSelect }) => (
    <View style={styles.ratingRow}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity key={star} onPress={() => onSelect(star)}>
          <Image
            source={require("../../../../assets/icons/review-star.svg")}
            style={[
              styles.starIcon,
              { tintColor: star <= rating ? "#FFD700" : "#FFFFFF" },
            ]}
            contentFit="contain"
          />
        </TouchableOpacity>
      ))}
      <Text style={styles.ratingText}>{rating} Stars and up</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Image
            source={require("../../../../assets/icons/left-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Filter</Text>
        <View style={{ width: 24 }} />
      </View>

      <Text style={styles.lookingForText}>I'm Looking for</Text>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "experts" && styles.tabActive]}
          onPress={() => setActiveTab("experts")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "experts" && styles.tabTextActive,
            ]}
          >
            Experts
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "courses" && styles.tabActive]}
          onPress={() => setActiveTab("courses")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "courses" && styles.tabTextActive,
            ]}
          >
            Courses
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {activeTab === "experts" ? (
          <>
            <FilterSection title="Specialization">
              <Dropdown
                title="Specialization"
                options={["Pediatrics", "Tutors", "Caregiver"]}
                selected={specialization}
                onSelect={setSpecialization}
              />
            </FilterSection>

            <FilterSection title="Availability">
              <ChipGroup
                items={[
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ]}
                selected={availability}
                onSelect={setAvailability}
                horizontal={true}
              />
            </FilterSection>

            <FilterSection title="Time Slots">
              <ChipGroup
                items={["Morning", "Afternoon", "Evening"]}
                selected={timeSlots}
                onSelect={setTimeSlots}
              />
            </FilterSection>

            <FilterSection title="Tutoring Experience">
              <Dropdown
                title="Experience"
                options={["1-3 Years", "3-5 Years", "5-8 Years", "8+ Years"]}
                selected={experience}
                onSelect={setExperience}
              />
            </FilterSection>

            <FilterSection title="Service Type">
              <Dropdown
                title="Service Type"
                options={["Home Visit", "Online", "Clinic"]}
                selected={serviceType}
                onSelect={setServiceType}
              />
            </FilterSection>

            <FilterSection title="Rating">
              <StarRating rating={rating} onSelect={setRating} />
            </FilterSection>

            <FilterSection title="Hourly Rate">
              <View style={styles.rangeLabels}>
                <Text style={styles.rangeText}>$10</Text>
                <Text style={styles.rangeText}>$100</Text>
              </View>
              <RangeSlider min={10} max={100} />
            </FilterSection>
          </>
        ) : (
          <>
            <FilterSection title="Category">
              <Dropdown
                title="Category"
                options={[
                  "Health",
                  "Education",
                  "Activity",
                  "Nutrition",
                  "Psychology",
                ]}
                selected={category}
                onSelect={setCategory}
              />
            </FilterSection>

            <FilterSection title="Difficulty Level">
              <Dropdown
                title="Difficulty"
                options={["Beginner", "Intermediate", "Advanced", "Expert"]}
                selected={difficulty}
                onSelect={setDifficulty}
              />
            </FilterSection>

            <FilterSection title="Rating">
              <StarRating rating={rating} onSelect={setRating} />
            </FilterSection>

            <FilterSection title="Price Range">
              <View style={styles.rangeLabels}>
                <Text style={styles.rangeText}>$0</Text>
                <Text style={styles.rangeText}>$500</Text>
              </View>
              <RangeSlider min={0} max={500} />
            </FilterSection>

            <FilterSection title="Duration">
              <ChipGroup
                items={["1-4 weeks", "1-3 months", "3-6 months", "6+ months"]}
                selected={duration}
                onSelect={setDuration}
              />
            </FilterSection>

            <FilterSection title="Released">
              <Dropdown
                title="Released"
                options={["Newest", "Oldest", "Last 30 days", "Last 6 months"]}
                selected={released}
                onSelect={setReleased}
              />
            </FilterSection>
          </>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => {
            setSpecialization("Tutors");
            setAvailability("Monday");
            setTimeSlots("Morning");
            setExperience("3-5 Years");
            setServiceType("Home Visit");
            setRating(3);
            setCategory("Education");
            setDifficulty("Beginner");
            setDuration("1-4 weeks");
            setReleased("Newest");
          }}
        >
          <Text style={styles.resetText}>Reset Filter</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.applyButton}
          onPress={() => router.push("/(main)/home/filter_result")}
        >
          <Text style={styles.applyText}>Apply Filter</Text>
        </TouchableOpacity>
      </View>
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
    paddingVertical: 15,
  },
  backButton: {
    padding: 5,
    marginRight: 10,
  },
  backIcon: {
    width: 14,
    height: 14,
  },
  headerTitle: {
    flex: 1,
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    color: colors.description,
    fontWeight: "bold",
  },
  lookingForText: {
    fontFamily: fonts.rubik,
    fontSize: 20,
    color: colors.primary,
    marginHorizontal: 20,
    marginBottom: 10,
    fontWeight: "800",
  },
  tabContainer: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray,
  },
  tabActive: {
    backgroundColor: colors.secondary,
  },
  tabText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.gray,
  },
  tabTextActive: {
    color: colors.white,
    fontWeight: "bold",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontFamily: fonts.rubik,
    fontSize: 18,
    color: colors.primary,
    marginBottom: 15,
    fontWeight: "800",
  },
  chipGroup: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chipGroupHorizontal: {
    flexDirection: "row",
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#EEEEEE",
  },
  chipSelected: {
    backgroundColor: colors.secondary,
    borderColor: colors.secondary,
  },
  chipText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
  },
  chipTextSelected: {
    color: colors.white,
    fontWeight: "bold",
  },
  dropdownContainer: {
    width: "100%",
  },
  dropdownHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.white,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#EEEEEE",
  },
  dropdownText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
  },
  dropdownIcon: {
    width: 12,
    height: 12,
  },
  dropdownList: {
    marginTop: 5,
    backgroundColor: colors.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#EEEEEE",
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  dropdownItem: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F5",
  },
  dropdownItemText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
  },
  rangeLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  rangeText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  starIcon: {
    width: 28,
    height: 28,
  },
  ratingText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    marginLeft: 5,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    flexDirection: "row",
    width: "100%",
    padding: 20,
    backgroundColor: colors.background,
    gap: 15,
    paddingBottom: 60,
  },
  resetButton: {
    flex: 1,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: colors.gray,
  },
  resetText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.description,
    fontWeight: "bold",
  },
  applyButton: {
    flex: 1,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.secondary,
    borderRadius: 30,
  },
  applyText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
});
