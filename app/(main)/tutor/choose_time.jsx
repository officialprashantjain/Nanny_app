import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  Dimensions,
  TextInput,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

export default function ChooseTimeScreen() {
  const params = useLocalSearchParams();
  const { counselorId } = params;
  const insets = useSafeAreaInsets();
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);
  const today = new Date();
  const [viewedDate, setViewedDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedFullDate, setSelectedFullDate] = useState(today);

  // Function to format date for display
  const formatDate = (date) => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
  };

  const [selectedDate, setSelectedDate] = useState(formatDate(today));
  const [childInfo, setChildInfo] = useState("Junior (Age 8)");
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [isSlotVisible, setIsSlotVisible] = useState(false);

  const TIME_SLOTS = [
    "09:30 - 10:00",
    "10:30 - 11:00",
    "11:00 - 11:30",
    "12:30 - 01:00",
    "04:00 - 04:30",
    "05:00 - 05:30",
    "06:30 - 07:00",
    "07:30 - 08:00",
  ];

  const generateCalendarDates = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    // Adjust for Monday start (0=Sun, 1=Mon, ..., 6=Sat)
    // In our Mon-Sun grid, if firstDay is Sun (0), it should be 7th position (index 6)
    const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const dates = [];
    // Prev month days
    for (let i = startOffset - 1; i >= 0; i--) {
      dates.push(daysInPrevMonth - i);
    }
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      dates.push(i);
    }
    // Next month days to fill 35 or 42 cells (5 or 6 rows)
    const totalCells = dates.length > 35 ? 42 : 35;
    const nextMonthDays = totalCells - dates.length;
    for (let i = 1; i <= nextMonthDays; i++) {
      dates.push(i);
    }
    return { dates, startOffset, daysInMonth, totalCells };
  };

  const {
    dates: DATES,
    startOffset,
    daysInMonth,
  } = generateCalendarDates(viewedDate);

  const handlePrevMonth = () => {
    setViewedDate(
      new Date(viewedDate.getFullYear(), viewedDate.getMonth() - 1, 1),
    );
  };

  const handleNextMonth = () => {
    setViewedDate(
      new Date(viewedDate.getFullYear(), viewedDate.getMonth() + 1, 1),
    );
  };

  const monthNames = [
    "JANUARY",
    "FEBRUARY",
    "MARCH",
    "APRIL",
    "MAY",
    "JUNE",
    "JULY",
    "AUGUST",
    "SEPTEMBER",
    "OCTOBER",
    "NOVEMBER",
    "DECEMBER",
  ];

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
          <Text style={styles.headerTitle}>Schedule Session</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.pageTitle}>Choose a Time Slot</Text>
        <Text style={styles.pageSubtitle}>Pick a time that works for you.</Text>

        {/* Section: For? */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>For?</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              value={childInfo}
              onChangeText={setChildInfo}
              placeholder="Enter child details"
              placeholderTextColor={Colors.neutral.light}
            />
            <Ionicons
              name="create-outline"
              size={18}
              color={Colors.neutral.medium}
            />
          </View>
        </View>

        {/* Section: When? */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>When?</Text>
          <TouchableOpacity
            style={styles.datePicker}
            onPress={() => setIsCalendarVisible(true)}
          >
            <View style={styles.datePickerLeft}>
              <Image
                source={require("../../../assets/svgs/calender.svg")}
                style={styles.calendarIcon}
                contentFit="contain"
              />
              <Text style={styles.datePickerText}>
                {selectedSlot
                  ? `${selectedDate} | ${selectedSlot}`
                  : selectedDate}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Slot Modal */}
      <Modal
        visible={isSlotVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsSlotVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalBlur}
            activeOpacity={1}
            onPress={() => setIsSlotVisible(false)}
          />
          <View
            style={[
              styles.calendarModal,
              { paddingBottom: Math.max(insets.bottom, 24) },
            ]}
          >
            <View style={styles.selectedDateBadge}>
              <Ionicons
                name="calendar-outline"
                size={16}
                color={Colors.primary}
              />
              <Text style={styles.selectedDateBadgeText}>{selectedDate}</Text>
            </View>

            <Text style={styles.inputLabel}>Select a Slot</Text>
            <View style={styles.slotsGrid}>
              {TIME_SLOTS.map((slot) => (
                <TouchableOpacity
                  key={slot}
                  style={[
                    styles.slotItem,
                    selectedSlot === slot && styles.selectedSlotItem,
                  ]}
                  onPress={() => setSelectedSlot(slot)}
                >
                  <Text
                    style={[
                      styles.slotText,
                      selectedSlot === slot && styles.selectedSlotText,
                    ]}
                  >
                    {slot}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {selectedSlot && (
              <TouchableOpacity
                style={[styles.confirmBtn, { marginTop: 40 }]}
                onPress={() => {
                  setIsSlotVisible(false);
                  setTimeout(() => {
                    router.push({
                      pathname: "/(main)/tutor/order_details",
                      params: { counselorId, selectedDate, selectedSlot, childInfo }
                    });
                  }, 300);
                }}
              >
                <Text style={styles.confirmBtnText}>Confirm Slot</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>
      {/* Calendar Modal */}
      <Modal
        visible={isCalendarVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsCalendarVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalBlur}
            activeOpacity={1}
            onPress={() => setIsCalendarVisible(false)}
          />
          <View
            style={[
              styles.calendarModal,
              { paddingBottom: Math.max(insets.bottom, 24) },
            ]}
          >
            <View style={styles.calendarHeader}>
              <TouchableOpacity onPress={handlePrevMonth}>
                <Ionicons
                  name="chevron-back"
                  size={20}
                  color={Colors.neutral.medium}
                />
              </TouchableOpacity>
              <Text style={styles.monthTitle}>
                {monthNames[viewedDate.getMonth()]} {viewedDate.getFullYear()}
              </Text>
              <TouchableOpacity onPress={handleNextMonth}>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={Colors.neutral.medium}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.weekdaysRow}>
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                <Text key={day} style={styles.weekdayText}>
                  {day}
                </Text>
              ))}
            </View>

            <View style={styles.datesGrid}>
              {DATES.map((date, i) => {
                const cellDate = new Date(
                  viewedDate.getFullYear(),
                  viewedDate.getMonth(),
                  date,
                );
                if (i < startOffset) cellDate.setMonth(cellDate.getMonth() - 1);
                if (i >= startOffset + daysInMonth)
                  cellDate.setMonth(cellDate.getMonth() + 1);

                const isSelected =
                  selectedFullDate &&
                  cellDate.toDateString() === selectedFullDate.toDateString();
                const isCurrentMonth =
                  i >= startOffset && i < startOffset + daysInMonth;

                return (
                  <TouchableOpacity
                    key={i}
                    style={[
                      styles.dateCell,
                      isSelected && styles.selectedDateCell,
                    ]}
                    onPress={() => {
                      setSelectedFullDate(cellDate);
                      setSelectedDate(formatDate(cellDate));
                      // Small delay for visual feedback before closing
                      setTimeout(() => {
                        setIsCalendarVisible(false);
                        setIsSlotVisible(true);
                      }, 300);
                    }}
                  >
                    <Text
                      style={[
                        styles.dateText,
                        isSelected && styles.selectedDateText,
                        !isCurrentMonth && styles.otherMonthDateText,
                      ]}
                    >
                      {date}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.lighter,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  backIcon: {
    width: 20,
    height: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    marginBottom: 32,
  },
  inputGroup: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 54,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    padding: 0,
  },
  datePicker: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 54,
  },
  datePickerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  calendarIcon: {
    width: 20,
    height: 20,
  },
  datePickerText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalBlur: {
    flex: 1,
  },
  calendarModal: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    minHeight: height * 0.6,
  },
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    gap: 40,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    width: 120,
    textAlign: "center",
  },
  weekdaysRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  weekdayText: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    width: 40,
    textAlign: "center",
  },
  datesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: (width - 48 - 280) / 6, // exactly 7 cells spacing
    rowGap: 12,
  },
  dateCell: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
  },
  selectedDateCell: {
    backgroundColor: Colors.primary,
  },
  dateText: {
    fontSize: 14,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  selectedDateText: {
    color: Colors.white,
    fontWeight: "700",
  },
  otherMonthDateText: {
    color: Colors.neutral.lighter,
  },
  slotsContainer: {
    marginTop: 8,
  },
  selectedDateBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.ui.tagBackground,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
    gap: 8,
    marginBottom: 20,
  },
  selectedDateBadgeText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
  slotsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
  },
  slotItem: {
    width: (width - 48 - 12) / 2,
    height: 48,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  selectedSlotItem: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  slotText: {
    fontSize: 14,
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
  },
  selectedSlotText: {
    color: Colors.white,
    fontWeight: "700",
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  },
  confirmBtn: {
    backgroundColor: Colors.primary,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  confirmBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700",
    fontFamily: Fonts.regular,
  },
});
