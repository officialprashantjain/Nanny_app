import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

const { width, height } = Dimensions.get("window");

export default function ScheduleSessionScreen() {
  const router = useRouter();
  const [childInfo, setChildInfo] = useState("Aarav (Age 6)");
  const [selectedSlot, setSelectedSlot] = useState("Choose a slot");
  const [showCalendar, setShowCalendar] = useState(false);
  const [showTimeSlots, setShowTimeSlots] = useState(false);

  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedFullDate, setSelectedFullDate] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
    date: today.getDate(),
  });

  const timeSlots = [
    "9:00 - 10:00",
    "10:00 - 11:00",
    "11:00 - 12:00",
    "12:00 - 01:00",
    "02:00 - 03:00",
    "03:00 - 04:00",
    "04:00 - 05:00",
    "05:00 - 06:00",
    "06:00 - 7:00",
    "07:00 - 8:00",
  ];

  const months = [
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

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOffset = (year, month) => {
    const day = new Date(year, month, 1).getDay(); // 0 is Sunday, 1 is Monday...
    return day === 0 ? 6 : day - 1; // Align to Monday as start of week (0 to 6)
  };

  const generateCalendarCells = (year, month) => {
    const offset = getFirstDayOffset(year, month);
    const daysInCurrentMonth = getDaysInMonth(year, month);
    const daysInPrevMonth = getDaysInMonth(year, month - 1);

    const cells = [];

    // Fill previous month days
    for (let i = offset - 1; i >= 0; i--) {
      cells.push({
        date: daysInPrevMonth - i,
        isCurrentMonth: false,
        month: month === 0 ? 11 : month - 1,
        year: month === 0 ? year - 1 : year,
      });
    }

    // Fill current month days
    for (let i = 1; i <= daysInCurrentMonth; i++) {
      cells.push({
        date: i,
        isCurrentMonth: true,
        month: month,
        year: year,
      });
    }

    // Fill next month days to complete 42 cells (6 rows)
    const remainingCells = 42 - cells.length;
    for (let i = 1; i <= remainingCells; i++) {
      cells.push({
        date: i,
        isCurrentMonth: false,
        month: month === 11 ? 0 : month + 1,
        year: month === 11 ? year + 1 : year,
      });
    }

    return cells;
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const formatSelectedDateHeader = (fullDate) => {
    const daysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const monthsName = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const d = new Date(fullDate.year, fullDate.month, fullDate.date);
    const dayName = daysOfWeek[d.getDay()];
    const monthName = monthsName[fullDate.month];
    return `${dayName}, ${fullDate.date} ${monthName}`;
  };

  const handleDateSelect = (cell) => {
    setSelectedFullDate({
      year: cell.year,
      month: cell.month,
      date: cell.date,
    });
    setShowCalendar(false);
    setShowTimeSlots(true);
  };

  const handleSlotSelect = (slot) => {
    const monthsShort = [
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
    const formattedDate = `${selectedFullDate.date} ${monthsShort[selectedFullDate.month]}`;
    setSelectedSlot(`${formattedDate}, ${slot}`);
    setShowTimeSlots(false);
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.headerSafeArea}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Image
              source={require("../../../assets/icons/left-arrow.svg")}
              style={styles.backIcon}
              tintColor={colors.description}
              contentFit="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Schedule Session</Text>
        </View>
      </SafeAreaView>

      <View style={styles.content}>
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>Choose a Time Slot</Text>
          <Text style={styles.subTitle}>Pick a time that works for you.</Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>For?</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={childInfo}
              onChangeText={setChildInfo}
              placeholder="Child Name (Age)"
            />
            <Image
              source={require("../../../assets/icons/arrow-black.svg")}
              style={styles.dropdownIcon}
              tintColor={colors.gray}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>When?</Text>
          <TouchableOpacity
            style={styles.inputWrapper}
            onPress={() => setShowCalendar(true)}
          >
            <View style={styles.dateSelector}>
              <Image
                source={require("../../../assets/icons/calender.svg")}
                style={styles.calendarIcon}
                tintColor={colors.gray}
              />
              <Text style={styles.inputText}>{selectedSlot}</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Calendar Modal */}
      <Modal visible={showCalendar} transparent={true} animationType="slide">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowCalendar(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />

            <View style={styles.calendarHeader}>
              <TouchableOpacity
                style={styles.monthNav}
                onPress={handlePrevMonth}
              >
                <Image
                  source={require("../../../assets/icons/left-arrow.svg")}
                  style={styles.monthArrow}
                  tintColor={colors.white}
                />
              </TouchableOpacity>
              <Text style={styles.monthText}>{months[currentMonth]}</Text>
              <TouchableOpacity
                style={styles.monthNav}
                onPress={handleNextMonth}
              >
                <Image
                  source={require("../../../assets/icons/left-arrow.svg")}
                  style={[
                    styles.monthArrow,
                    { transform: [{ rotate: "180deg" }] },
                  ]}
                  tintColor={colors.white}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.calendarGrid}>
              <View style={styles.daysRow}>
                {days.map((day) => (
                  <Text key={day} style={styles.dayLabel}>
                    {day}
                  </Text>
                ))}
              </View>
              <View style={styles.datesGrid}>
                {generateCalendarCells(currentYear, currentMonth).map(
                  (cell, index) => {
                    const isSelected =
                      selectedFullDate.date === cell.date &&
                      selectedFullDate.month === cell.month &&
                      selectedFullDate.year === cell.year;

                    return (
                      <TouchableOpacity
                        key={index}
                        style={[
                          styles.dateCell,
                          isSelected &&
                            cell.isCurrentMonth &&
                            styles.selectedDateCell,
                          !cell.isCurrentMonth && styles.disabledDateCell,
                        ]}
                        onPress={() => {
                          if (cell.isCurrentMonth) {
                            handleDateSelect(cell);
                          }
                        }}
                      >
                        <Text
                          style={[
                            styles.dateText,
                            isSelected &&
                              cell.isCurrentMonth &&
                              styles.selectedDateText,
                            !cell.isCurrentMonth && styles.disabledDateText,
                          ]}
                        >
                          {cell.date < 10 ? `0${cell.date}` : cell.date}
                        </Text>
                      </TouchableOpacity>
                    );
                  },
                )}
              </View>
            </View>
            <View style={styles.indicator} />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Time Slot Modal */}
      <Modal visible={showTimeSlots} transparent={true} animationType="slide">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowTimeSlots(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />

            <TouchableOpacity style={styles.selectedDateHeader}>
              <View style={styles.dateHeaderContent}>
                <View style={styles.calendarIconCircle}>
                  <Image
                    source={require("../../../assets/icons/calender.svg")}
                    style={styles.tinyCalendarIcon}
                    tintColor="#FF73A7"
                  />
                </View>
                <Text style={styles.selectedDateHeaderText}>
                  {formatSelectedDateHeader(selectedFullDate)}
                </Text>
              </View>
              <Image
                source={require("../../../assets/icons/left-arrow.svg")}
                style={[styles.backIcon, { transform: [{ rotate: "180deg" }] }]}
                tintColor={colors.description}
              />
            </TouchableOpacity>

            <View style={styles.slotsGrid}>
              {timeSlots.map((slot, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.slotButton,
                    selectedSlot.includes(slot) && styles.selectedSlotButton,
                  ]}
                  onPress={() => handleSlotSelect(slot)}
                >
                  <Text
                    style={[
                      styles.slotText,
                      selectedSlot.includes(slot) && styles.selectedSlotText,
                    ]}
                  >
                    {slot}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.confirmBtn}
                onPress={() => {
                  setShowTimeSlots(false);
                }}
              >
                <Text style={styles.confirmBtnText}>Confirm Slot</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Persistent Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.bookBtn,
            selectedSlot === "Choose a slot" && styles.disabledBtn,
          ]}
          onPress={() => router.push("/(main)/tutor/order-details")}
          disabled={selectedSlot === "Choose a slot"}
        >
          <Text style={styles.bookBtnText}>Confirm Slot</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF6E6",
  },
  headerSafeArea: {
    backgroundColor: "#FFF6E6",
    zIndex: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  backButton: {
    padding: 5,
    marginRight: 12,
  },
  backIcon: {
    width: 14,
    height: 14,
  },
  headerTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    fontWeight: "bold",
    color: colors.description,
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  titleSection: {
    marginBottom: 32,
  },
  mainTitle: {
    fontFamily: "Choco Shake",
    fontSize: 18,
    color: "#346960",
    lineHeight: 26,
    marginBottom: 4,
  },
  subTitle: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
    lineHeight: 20,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
    marginBottom: 8,
  },
  inputWrapper: {
    backgroundColor: colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#666666",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    height: 48,
    shadowColor: "rgba(52, 64, 84, 0.08)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  input: {
    flex: 1,
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
  },
  dropdownIcon: {
    width: 12,
    height: 12,
    transform: [{ rotate: "90deg" }],
  },
  dateSelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  calendarIcon: {
    width: 20,
    height: 20,
  },
  inputText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFF6E6",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 20,
  },
  modalHandle: {
    width: 72,
    height: 4,
    backgroundColor: "#E2E8F0",
    borderRadius: 100,
    alignSelf: "center",
    marginBottom: 24,
  },
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
    backgroundColor: colors.background,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#666666",
    padding: 8,
    alignSelf: "center",
  },
  monthNav: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#346960",
    backgroundColor: "#346960",
    justifyContent: "center",
    alignItems: "center",
  },
  monthArrow: {
    width: 12,
    height: 12,
  },
  monthText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: "#0F172A",
    fontWeight: "500",
  },
  calendarGrid: {
    marginBottom: 32,
  },
  daysRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  dayLabel: {
    width: 46,
    textAlign: "center",
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#1E293B",
  },
  datesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
  },
  dateCell: {
    width: 46,
    height: 46,
    justifyContent: "center",
    alignItems: "center",
  },
  selectedDateCell: {
    backgroundColor: "#346960",
    borderRadius: 10,
    shadowColor: "rgba(0, 0, 0, 0.16)",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  dateText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#1E293B",
  },
  selectedDateText: {
    color: colors.white,
  },
  disabledDateText: {
    color: "#94A3B8",
  },
  indicator: {
    width: 136,
    height: 5,
    backgroundColor: "#666666",
    borderRadius: 31,
    alignSelf: "center",
    marginTop: 10,
  },
  selectedDateHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.background,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#666666",
    padding: 8,
    marginBottom: 12,
  },
  dateHeaderContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  calendarIconCircle: {
    padding: 10,
    backgroundColor: "rgba(255, 115, 167, 0.2)",
    borderRadius: 100,
  },
  tinyCalendarIcon: {
    width: 16,
    height: 16,
  },
  selectedDateHeaderText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
  },
  slotsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    justifyContent: "space-between",
    marginBottom: 24,
  },
  slotButton: {
    width: (width - 64) / 2,
    padding: 8,
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    alignItems: "center",
    shadowColor: "rgba(52, 64, 84, 0.08)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  selectedSlotButton: {
    backgroundColor: "#346960",
    borderColor: colors.white,
  },
  slotText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
  },
  selectedSlotText: {
    color: colors.white,
  },
  modalFooter: {
    marginTop: 12,
  },
  confirmBtn: {
    backgroundColor: colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "rgba(0, 0, 0, 0.16)",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  confirmBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: colors.background,
  },
  bookBtn: {
    backgroundColor: colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 60,
  },
  disabledBtn: {
    opacity: 0.5,
  },
  bookBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
});
