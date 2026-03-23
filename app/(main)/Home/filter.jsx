import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  PanResponder,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";

const SPECIALIZATIONS = [
  "Homework Help",
  "Math Tutoring",
  "Science Projects",
  "Coding for Kids",
  "English Literature",
];
const TIMESLOTS = ["Morning", "Afternoon", "Evening"];
const EXPERIENCE_LEVELS = ["1-2 Years", "3-5 Years", "5-10 Years", "10+ Years"];
const SERVICE_TYPES = ["Courses", "One-on-One", "Group Session", "Webinar"];
const COURSE_CATEGORIES = ["Math Help", "Art & Craft", "Language", "Music"];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];

const RELEASED_OPTIONS = [
  "In last 1 Month",
  "In last 3 Month",
  "In last 6 Month",
  "In last 1 Year",
];

// ─── Reusable Dropdown Component ──────────────────────────────────────────────
const FilterDropdown = ({ label, options, selected, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.7}
      >
        <Text style={styles.dropdownText}>{selected || `Select ${label}`}</Text>
        <Ionicons
          name={isOpen ? "chevron-up" : "chevron-down"}
          size={16}
          color="#6B7280"
        />
      </TouchableOpacity>

      {isOpen && (
        <View style={styles.dropdownMenu}>
          {options.map((opt) => (
            <TouchableOpacity
              key={opt}
              style={[
                styles.dropdownOption,
                selected === opt && styles.dropdownOptionSelected,
              ]}
              onPress={() => {
                onSelect(opt);
                setIsOpen(false);
              }}
            >
              <Text
                style={[
                  styles.optionText,
                  selected === opt && styles.optionTextSelected,
                ]}
              >
                {opt}
              </Text>
              {selected === opt && (
                <Ionicons name="checkmark" size={16} color={Colors.primary} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

// ─── Experts Filter ───────────────────────────────────────────────────────────
const ExpertsFilter = () => {
  const [specialization, setSpecialization] = useState("Homework Help");
  const [availability, setAvailability] = useState("Monthly");
  const [activeTime, setActiveTime] = useState("Afternoon");
  const [experience, setExperience] = useState("1-2 Years");
  const [serviceType, setServiceType] = useState("Courses");

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
      <FilterDropdown
        label="Specialization"
        options={SPECIALIZATIONS}
        selected={specialization}
        onSelect={setSpecialization}
      />

      {/* Availability */}
      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>Availability</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {[
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ].map((d) => (
            <TouchableOpacity
              key={d}
              onPress={() => setAvailability(d)}
              style={[styles.chip, availability === d && styles.chipActive]}
            >
              <Text
                style={[
                  styles.chipText,
                  availability === d && styles.chipTextActive,
                ]}
              >
                {d}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Timeslots */}
      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>Timeslots</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {TIMESLOTS.map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => setActiveTime(t)}
              style={[styles.chip, activeTime === t && styles.chipActive]}
            >
              <Text
                style={[
                  styles.chipText,
                  activeTime === t && styles.chipTextActive,
                ]}
              >
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FilterDropdown
        label="Tutoring Experience"
        options={EXPERIENCE_LEVELS}
        selected={experience}
        onSelect={setExperience}
      />

      <FilterDropdown
        label="Service Type"
        options={SERVICE_TYPES}
        selected={serviceType}
        onSelect={setServiceType}
      />

      {/* Rating */}
      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>Rating</Text>
        <StarSelector />
        <Text style={styles.ratingHint}>3 Stars and up</Text>
      </View>

      {/* Hourly Rate */}
      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>Hourly Rate</Text>
        <DualRangeTrack initialMin={0.25} initialMax={0.75} />
        <View style={styles.sliderLabels}>
          <Text style={styles.sliderLabel}>₹12</Text>
          <Text style={styles.sliderLabel}>₹20</Text>
        </View>
      </View>
    </ScrollView>
  );
};

// ─── Programs Filter ──────────────────────────────────────────────────────────
const ProgramsFilter = () => {
  const [courseCategory, setCourseCategory] = useState("Math Help");
  const [difficultyLevel, setDifficultyLevel] = useState("Beginner");
  const [rating, setRating] = useState(3);
  const [activeDuration, setActiveDuration] = useState("3-6 hrs");
  const [released, setReleased] = useState("In last 6 Month");

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
      <FilterDropdown
        label="Course Category"
        options={COURSE_CATEGORIES}
        selected={courseCategory}
        onSelect={setCourseCategory}
      />

      <FilterDropdown
        label="Difficulty Level"
        options={LEVELS}
        selected={difficultyLevel}
        onSelect={setDifficultyLevel}
      />

      {/* Rating */}
      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>Rating</Text>
        <StarSelector rating={rating} onRate={setRating} />
        <Text style={styles.ratingHint}>3 Stars and up</Text>
      </View>

      {/* Price Range */}
      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>Price Range</Text>
        <DualRangeTrack initialMin={0.15} initialMax={0.65} />
        <View style={styles.sliderLabels}>
          <Text style={styles.sliderLabel}>₹0</Text>
          <Text style={styles.sliderLabel}>₹20</Text>
        </View>
      </View>

      {/* Duration */}
      <View style={styles.fieldGroup}>
        <Text style={styles.fieldLabel}>Duration</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {["<1 hr", "1-3 hrs", "3-6 hrs", "6+ hrs"].map((d) => (
            <TouchableOpacity
              key={d}
              onPress={() => setActiveDuration(d)}
              style={[styles.chip, activeDuration === d && styles.chipActive]}
            >
              <Text
                style={[
                  styles.chipText,
                  activeDuration === d && styles.chipTextActive,
                ]}
              >
                {d}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FilterDropdown
        label="Released"
        options={RELEASED_OPTIONS}
        selected={released}
        onSelect={setReleased}
      />
    </ScrollView>
  );
};

// ─── Dual Range Track (interactive handles) ─────────────────────────────
const DualRangeTrack = ({
  initialMin = 0.2,
  initialMax = 0.8,
  onRangeChange,
}) => {
  const [minFill, setMinFill] = useState(initialMin);
  const [maxFill, setMaxFill] = useState(initialMax);
  const trackRef = React.useRef(null);
  const [trackWidth, setTrackWidth] = useState(0);

  const handlePan = (evt, gestureState, handle) => {
    if (trackWidth === 0) return;

    // Calculate new position as a percentage
    let newPos = (gestureState.moveX - 24) / trackWidth; // 24 is roughly the screen padding
    newPos = Math.max(0, Math.min(1, newPos));

    if (handle === "min") {
      if (newPos < maxFill - 0.05) {
        setMinFill(newPos);
        onRangeChange?.(newPos, maxFill);
      }
    } else {
      if (newPos > minFill + 0.05) {
        setMaxFill(newPos);
        onRangeChange?.(minFill, newPos);
      }
    }
  };

  const minPanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (evt, gestureState) =>
      handlePan(evt, gestureState, "min"),
  });

  const maxPanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (evt, gestureState) =>
      handlePan(evt, gestureState, "max"),
  });

  return (
    <View
      style={{ marginVertical: 12, height: 30, justifyContent: "center" }}
      onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
    >
      {/* Background Track */}
      <View
        style={{
          height: 6,
          backgroundColor: Colors.neutral.light,
          borderRadius: 3,
        }}
      >
        {/* Active Range Fill */}
        <View
          style={{
            position: "absolute",
            left: `${minFill * 100}%`,
            right: `${(1 - maxFill) * 100}%`,
            height: "100%",
            backgroundColor: Colors.primary,
            borderRadius: 3,
          }}
        />
      </View>

      {/* Min Handle */}
      <View
        {...minPanResponder.panHandlers}
        style={{
          position: "absolute",
          left: `${minFill * 100}%`,
          marginLeft: -11, // half of width (22)
          width: 22,
          height: 22,
          borderRadius: 11,
          backgroundColor: Colors.white,
          borderWidth: 2,
          borderColor: Colors.primary,
          shadowColor: Colors.black,
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.2,
          shadowRadius: 2,
          elevation: 4,
          zIndex: 2,
        }}
      />

      {/* Max Handle */}
      <View
        {...maxPanResponder.panHandlers}
        style={{
          position: "absolute",
          left: `${maxFill * 100}%`,
          marginLeft: -11,
          width: 22,
          height: 22,
          borderRadius: 11,
          backgroundColor: Colors.white,
          borderWidth: 2,
          borderColor: Colors.primary,
          shadowColor: Colors.black,
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.2,
          shadowRadius: 2,
          elevation: 4,
          zIndex: 2,
        }}
      />
    </View>
  );
};

// ─── Star Selector ─────────────────────────────────────────────────────────────
const StarSelector = ({ rating = 3, onRate }) => (
  <View style={{ flexDirection: "row", gap: 12, marginVertical: 8 }}>
    {[1, 2, 3, 4, 5].map((s) => (
      <TouchableOpacity key={s} onPress={() => onRate?.(s)} activeOpacity={0.7}>
        <Ionicons
          name={s <= rating ? "star" : "star-outline"}
          size={22}
          color={Colors.ui.star}
        />
      </TouchableOpacity>
    ))}
  </View>
);

// ─── Main Filter Screen ────────────────────────────────────────────────────────
export default function FilterScreen() {
  const [activeTab, setActiveTab] = useState("Experts");

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons
            name="chevron-back"
            size={22}
            color={Colors.neutral.darker}
          />
          <Text style={styles.headerTitle}>Filters</Text>
        </TouchableOpacity>
      </View>

      {/* I'm looking for toggle */}
      <View style={styles.tabWrapper}>
        <Text style={styles.lookingForLabel}>I'm looking for</Text>
        <View style={styles.tabRow}>
          {["Experts", "Programs"].map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
            >
              <Text
                style={[
                  styles.tabBtnText,
                  activeTab === tab && styles.tabBtnTextActive,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Content area */}
      <View style={styles.content}>
        {activeTab === "Experts" ? <ExpertsFilter /> : <ProgramsFilter />}
      </View>

      {/* Bottom Buttons */}
      <View style={styles.bottomRow}>
        <TouchableOpacity style={styles.resetBtn}>
          <Text style={styles.resetText}>Reset Filter</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.applyBtn}
          onPress={() => router.push("/(main)/Home/filter-results")}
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
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.lighter,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  tabWrapper: {
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 8,
  },
  lookingForLabel: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 14,
  },
  tabRow: {
    flexDirection: "row",
    gap: 12,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    backgroundColor: Colors.neutral.offWhite,
  },
  tabBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabBtnText: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
  tabBtnTextActive: {
    color: Colors.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  fieldGroup: {
    marginBottom: 24,
  },
  fieldLabel: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.neutral.darker,
    marginBottom: 14,
    fontFamily: Fonts.regular,
  },
  dropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 14,
    backgroundColor: Colors.neutral.offWhite,
  },
  dropdownText: {
    fontSize: 13,
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
  },
  dropdownMenu: {
    marginTop: 4,
    backgroundColor: Colors.neutral.lightest,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    overflow: "hidden",
  },
  dropdownOption: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.lighter,
  },
  dropdownOptionSelected: {
    backgroundColor: "rgba(5, 150, 105, 0.05)",
  },
  optionText: {
    fontSize: 13,
    color: Colors.text.secondary,
    fontFamily: Fonts.regular,
  },
  optionTextSelected: {
    color: Colors.primary,
    fontWeight: "600",
  },
  chipRow: {
    flexDirection: "row",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    backgroundColor: Colors.neutral.offWhite,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: 13,
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
  },
  chipTextActive: {
    color: Colors.white,
    fontWeight: "600",
  },
  ratingHint: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 4,
    fontFamily: Fonts.regular,
  },
  sliderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: -6,
  },
  sliderLabel: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  bottomRow: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.lighter,
  },
  resetBtn: {
    flex: 1,
    height: 52,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  resetText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
  applyBtn: {
    flex: 1,
    height: 52,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  applyText: {
    fontSize: 14,
    color: Colors.white,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
});
