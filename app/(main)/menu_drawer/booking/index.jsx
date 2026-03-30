import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router, useFocusEffect } from "expo-router";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getMyBookings } from "../../../../src/services/counselorService";

const { width, height } = Dimensions.get("window");

const CANCEL_REASONS = [
  "I found a better alternative",
  "I have a scheduling conflict",
  "I am no longer interested",
  "Other",
];

const REPORT_REASONS = [
  "The tutor did not show up",
  "Inappropriate behavior",
  "Poor internet connection/technical issues",
  "The session was completely unhelpful",
  "Other",
];

export default function BookingScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [menuVisible, setMenuVisible] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [loading, setLoading] = useState(true);
  const [allBookings, setAllBookings] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await getMyBookings();
      console.log(res.data);
      setAllBookings(res.data.bookings || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchBookings();
  }, []);

  // Overlay States
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const [reportModalVisible, setReportModalVisible] = useState(false);
  const [reportSubmittedVisible, setReportSubmittedVisible] = useState(false);
  const [cancelModalVisible, setCancelModalVisible] = useState(false);
  const [cancelConfirmVisible, setCancelConfirmVisible] = useState(false);

  // Custom Dropdown states
  const [cancelReason, setCancelReason] = useState(CANCEL_REASONS[0]);
  const [cancelDropdownVisible, setCancelDropdownVisible] = useState(false);
  const [reportReason, setReportReason] = useState(REPORT_REASONS[0]);
  const [reportDropdownVisible, setReportDropdownVisible] = useState(false);
  const [cancelComment, setCancelComment] = useState("");
  const [reportComment, setReportComment] = useState("");

  // Reschedule Calendar/Slot States
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);
  const [isSlotVisible, setIsSlotVisible] = useState(false);
  const today = new Date();
  const [viewedDate, setViewedDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedFullDate, setSelectedFullDate] = useState(today);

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
  const [selectedSlot, setSelectedSlot] = useState(null);

  const generateCalendarDates = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    const dates = [];
    for (let i = startOffset - 1; i >= 0; i--) dates.push(daysInPrevMonth - i);
    for (let i = 1; i <= daysInMonth; i++) dates.push(i);
    const totalCells = dates.length > 35 ? 42 : 35;
    const nextMonthDays = totalCells - dates.length;
    for (let i = 1; i <= nextMonthDays; i++) dates.push(i);
    return { dates, startOffset, daysInMonth, totalCells };
  };

  const {
    dates: DATES,
    startOffset,
    daysInMonth,
  } = generateCalendarDates(viewedDate);

  const handlePrevMonth = () =>
    setViewedDate(
      new Date(viewedDate.getFullYear(), viewedDate.getMonth() - 1, 1),
    );
  const handleNextMonth = () =>
    setViewedDate(
      new Date(viewedDate.getFullYear(), viewedDate.getMonth() + 1, 1),
    );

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

  const isUpcoming = (booking) => {
    const sessionDate = new Date(booking.sessionDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Ignore time for comparison mapping
    return sessionDate >= today;
  };

  const filteredUpcoming = allBookings.filter(
    (b) =>
      isUpcoming(b) &&
      (b.counselorId?.name || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase()),
  );
  const filteredPast = allBookings.filter(
    (b) =>
      !isUpcoming(b) &&
      (b.counselorId?.name || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase()),
  );

  const bookings = activeTab === "upcoming" ? filteredUpcoming : filteredPast;

  const openMenu = (booking, event) => {
    const { pageY, pageX } = event.nativeEvent;
    // Set position as just below the icon (adjusting for typical icon size and menu width)
    setMenuPosition({ x: pageX - 160, y: pageY + 10 });
    setSelectedBooking(booking);
    setMenuVisible(true);
  };

  const handleAction = (action) => {
    setMenuVisible(false);
    if (action === "report") setReportModalVisible(true);
    if (action === "cancel") setCancelModalVisible(true);
    if (action === "reschedule") setIsCalendarVisible(true);
    // Add other actions like start, rate etc.
  };

  const submitReport = () => {
    setReportModalVisible(false);
    setReportSubmittedVisible(true);
  };

  const submitCancel = () => {
    setCancelModalVisible(false);
    setCancelConfirmVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bookings</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputWrapper}>
          <Image
            source={require("../../../../assets/svgs/search.svg")}
            style={styles.searchIcon}
            contentFit="contain"
          />
          <TextInput
            placeholder="Search bookings..."
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          onPress={() => setActiveTab("upcoming")}
          style={[styles.tab, activeTab === "upcoming" && styles.activeTab]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "upcoming" && styles.activeTabText,
            ]}
          >
            Upcoming
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab("past")}
          style={[styles.tab, activeTab === "past" && styles.activeTab]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "past" && styles.activeTabText,
            ]}
          >
            Booking History
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.bookingList}>
        {loading ? (
          <ActivityIndicator
            size="large"
            color={Colors.primary}
            style={{ marginTop: 40 }}
          />
        ) : bookings.length === 0 ? (
          <Text
            style={{
              textAlign: "center",
              marginTop: 40,
              color: Colors.neutral.medium,
              fontFamily: Fonts.regular,
            }}
          >
            {searchQuery ? "No matching bookings found." : "No bookings found."}
          </Text>
        ) : (
          bookings.map((item) => (
            <View key={item._id} style={styles.bookingCard}>
              <View
                style={[styles.iconContainer, { backgroundColor: "#E0F2FE" }]}
              >
                <Image
                  source={
                    item.counselorId?.profilePic
                      ? { uri: item.counselorId.profilePic }
                      : require("../../../../assets/svgs/expert.svg")
                  }
                  style={styles.cardImage}
                  contentFit="cover"
                />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>
                  {item.counselorId?.name || "Counselor Session"}
                </Text>
                <Text style={styles.cardSubTitle}>
                  {item.counselorId?.specializations?.[0]?.name || "Session"} ·{" "}
                  {formatDate(new Date(item.sessionDate))}
                </Text>
              </View>
              <TouchableOpacity
                onPress={(e) => openMenu(item, e)}
                style={styles.dotsButton}
              >
                <Ionicons
                  name="ellipsis-vertical"
                  size={20}
                  color={Colors.neutral.medium}
                />
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>

      <Modal visible={menuVisible} transparent animationType="none">
        <TouchableOpacity
          style={styles.transparentOverlay}
          activeOpacity={1}
          onPress={() => setMenuVisible(false)}
        >
          <View
            style={[
              styles.menuPopup,
              { top: menuPosition.y, left: menuPosition.x },
            ]}
          >
            {activeTab === "upcoming" ? (
              <>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => handleAction("start")}
                >
                  <Image
                    source={require("../../../../assets/svgs/play-button.svg")}
                    style={styles.menuSvgIcon}
                    contentFit="contain"
                  />
                  <Text style={styles.menuText}>Start</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => handleAction("reschedule")}
                >
                  <Image
                    source={require("../../../../assets/svgs/calender.svg")}
                    style={styles.menuSvgIcon}
                    contentFit="contain"
                  />
                  <Text style={styles.menuText}>Reschedule</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => handleAction("cancel")}
                >
                  <View style={styles.wrongIconWrapper}>
                    <Image
                      source={require("../../../../assets/svgs/wrong.svg")}
                      style={styles.menuSvgIcon}
                    />
                  </View>
                  <Text style={styles.menuText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => handleAction("report")}
                >
                  <Ionicons
                    name="flag-outline"
                    size={20}
                    color={Colors.neutral.medium}
                  />
                  <Text style={styles.menuText}>Report</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity style={styles.menuItem}>
                  <Ionicons
                    name="star-outline"
                    size={20}
                    color={Colors.neutral.medium}
                  />
                  <Text style={styles.menuText}>Rate Robert</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => handleAction("report")}
                >
                  <Ionicons
                    name="flag-outline"
                    size={20}
                    color={Colors.neutral.medium}
                  />
                  <Text style={styles.menuText}>Report</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Report Modal Flow */}
      <Modal
        visible={reportModalVisible || reportSubmittedVisible}
        transparent
        animationType="slide"
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "padding"}
          style={styles.bottomOverlay}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={{ flex: 1 }} />
          </TouchableWithoutFeedback>
          {reportSubmittedVisible ? (
            <View
              style={[
                styles.bottomSheet,
                {
                  alignItems: "center",
                  paddingBottom: Math.max(insets.bottom, 24) + 20,
                },
              ]}
            >
              <View style={styles.successIconWrapper}>
                <Image
                  source={require("../../../../assets/svgs/check-circle.svg")}
                  style={styles.successIconSvg}
                />
              </View>
              <Text style={styles.successTitle}>Report Submitted</Text>
              <Text style={styles.successSub}>
                Thank you for your feedback. Our team will review the issue and
                update you soon.
              </Text>
              <TouchableOpacity
                style={styles.primaryBtn1}
                onPress={() => setReportSubmittedVisible(false)}
              >
                <Text style={styles.primaryBtnText}>Go to Home</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View
              style={[
                styles.bottomSheet,
                { paddingBottom: Math.max(insets.bottom, 24) + 20 },
              ]}
            >
              <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>REPORT SESSION</Text>
                <TouchableOpacity onPress={() => setReportModalVisible(false)}>
                  <Ionicons name="close" size={24} color={Colors.black} />
                </TouchableOpacity>
              </View>
              <Text style={styles.label}>Choose a reason</Text>
              <TouchableOpacity
                style={styles.dropdownField}
                onPress={() => setReportDropdownVisible(!reportDropdownVisible)}
              >
                <Text style={styles.dropdownText}>{reportReason}</Text>
                <Ionicons
                  name={reportDropdownVisible ? "chevron-up" : "chevron-down"}
                  size={20}
                  color={Colors.neutral.medium}
                />
              </TouchableOpacity>

              {reportDropdownVisible && (
                <View style={styles.dropdownList}>
                  {REPORT_REASONS.map((reason, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setReportReason(reason);
                        setReportDropdownVisible(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{reason}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              <Text style={styles.label}>Comment</Text>
              <TextInput
                style={[styles.textArea, { color: Colors.black }]}
                placeholderTextColor="#9CA3AF"
                placeholder="e.g. they had technical problems..."
                multiline
                numberOfLines={4}
                value={reportComment}
                onChangeText={setReportComment}
              />
              <View style={styles.sheetButtons}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => setReportModalVisible(false)}
                >
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.submitBtn}
                  onPress={submitReport}
                >
                  <Text style={styles.submitBtnText}>Send Report</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </KeyboardAvoidingView>
      </Modal>

      {/* Cancel Modal Flow */}
      <Modal
        visible={cancelModalVisible || cancelConfirmVisible}
        transparent
        animationType="slide"
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "padding"}
          style={styles.bottomOverlay}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={{ flex: 1 }} />
          </TouchableWithoutFeedback>
          {cancelConfirmVisible ? (
            <View
              style={[
                styles.bottomSheet,
                {
                  alignItems: "center",
                  paddingBottom: Math.max(insets.bottom, 24) + 20,
                },
              ]}
            >
              <Text style={styles.successTitle}>Cancel Session</Text>
              <Text style={styles.successSub}>
                Your session cancellation request has been submitted
                successfully.
              </Text>
              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={() => setCancelConfirmVisible(false)}
              >
                <Text style={styles.primaryBtnText}>Confirm to Cancel</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View
              style={[
                styles.bottomSheet,
                { paddingBottom: Math.max(insets.bottom, 24) + 20 },
              ]}
            >
              <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>CANCEL SESSION</Text>
                <TouchableOpacity onPress={() => setCancelModalVisible(false)}>
                  <Ionicons name="close" size={24} color={Colors.black} />
                </TouchableOpacity>
              </View>
              <Text style={styles.label}>Choose a reason</Text>
              <TouchableOpacity
                style={styles.dropdownField}
                onPress={() => setCancelDropdownVisible(!cancelDropdownVisible)}
              >
                <Text style={styles.dropdownText}>{cancelReason}</Text>
                <Ionicons
                  name={cancelDropdownVisible ? "chevron-up" : "chevron-down"}
                  size={20}
                  color={Colors.neutral.medium}
                />
              </TouchableOpacity>

              {cancelDropdownVisible && (
                <View style={styles.dropdownList}>
                  {CANCEL_REASONS.map((reason, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setCancelReason(reason);
                        setCancelDropdownVisible(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{reason}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              <Text style={styles.label}>Comment</Text>
              <TextInput
                style={[styles.textArea, { color: Colors.black }]}
                placeholderTextColor="#9CA3AF"
                placeholder="e.g. they had technical problems..."
                multiline
                numberOfLines={4}
                value={cancelComment}
                onChangeText={setCancelComment}
              />
              <TouchableOpacity
                style={styles.submitCancelBtn}
                onPress={submitCancel}
              >
                <Text style={styles.submitBtnText}>Continue to Cancel</Text>
              </TouchableOpacity>
            </View>
          )}
        </KeyboardAvoidingView>
      </Modal>

      {/* Slot Modal (Exactly like choose_time) */}
      <Modal
        visible={isSlotVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsSlotVisible(false)}
      >
        <View style={styles.bottomOverlay}>
          <TouchableOpacity
            style={styles.modalBlur}
            activeOpacity={1}
            onPress={() => setIsSlotVisible(false)}
          />
          <View
            style={[
              styles.calendarModal,
              { paddingBottom: Math.max(insets.bottom, 24) + 20 },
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
            {/* <View style={styles.slotsGrid}>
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
            </View> */}

            {selectedSlot && (
              <TouchableOpacity
                style={[styles.confirmSlotBtn, { marginTop: 40 }]}
                onPress={() => {
                  setIsSlotVisible(false);
                  // Action for confirming reschedule
                }}
              >
                <Text style={styles.confirmBtnText}>Confirm Slot</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>

      {/* Calendar Modal (Exactly like choose_time) */}
      <Modal
        visible={isCalendarVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsCalendarVisible(false)}
      >
        <View style={styles.bottomOverlay}>
          <TouchableOpacity
            style={styles.modalBlur}
            activeOpacity={1}
            onPress={() => setIsCalendarVisible(false)}
          />
          <View
            style={[
              styles.calendarModal,
              { paddingBottom: Math.max(insets.bottom, 24) + 20 },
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
                      setIsCalendarVisible(false);
                      setIsSlotVisible(true);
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
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: Fonts.regular,
    marginLeft: 15,
    color: Colors.black,
    fontWeight: "700",
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    padding: 0,
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
  },
  activeTab: {
    backgroundColor: "#7DABA0",
  },
  tabText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  activeTabText: {
    color: Colors.white,
  },
  bookingList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  bookingCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  cardImage: {
    width: 48,
    height: 48,
    borderRadius: 8,
  },
  cardInfo: {
    flex: 1,
    marginLeft: 15,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    marginBottom: 4,
  },
  cardSubTitle: {
    fontSize: 13,
    color: Colors.neutral.medium,
  },
  dotsButton: {
    padding: 5,
  },
  centeredOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  bottomOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  transparentOverlay: {
    flex: 1,
    backgroundColor: "transparent",
  },
  menuPopup: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 10,
    width: 180,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    position: "absolute",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 10,
    gap: 12,
  },
  menuText: {
    fontSize: 15,
    color: "#6B7280",
    fontFamily: Fonts.regular,
  },
  menuSvgIcon: {
    width: 18,
    height: 18,
  },
  bottomSheet: {
    backgroundColor: Colors.white,
    width: "100%",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    paddingBottom: 40,
  },
  sheetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  sheetTitle: {
    fontSize: 16,
    fontFamily: Fonts.bold,
    color: Colors.black,
  },
  label: {
    fontSize: 14,
    color: "#4B5563",
    marginBottom: 10,
  },
  dropdownField: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  dropdownText: {
    fontSize: 15,
    color: Colors.neutral.darker,
  },
  textArea: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 15,
    height: 100,
    textAlignVertical: "top",
    marginBottom: 25,
  },
  dropdownList: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    marginTop: -10,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  dropdownItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  dropdownItemText: {
    fontSize: 15,
    color: Colors.neutral.darker,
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
    justifyContent: "space-between",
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
  selectedDateBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0FDFA",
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
    borderColor: "#E5E7EB",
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
  confirmSlotBtn: {
    backgroundColor: Colors.primary,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  sheetButtons: {
    flexDirection: "row",
    gap: 15,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
  },
  cancelBtnText: {
    fontSize: 16,
    color: "#6B7280",
    fontFamily: Fonts.regular,
  },
  submitBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: "#7DABA0",
    alignItems: "center",
  },
  submitCancelBtn: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.ui.red,
    alignItems: "center",
  },
  submitBtnText: {
    fontSize: 16,
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
  successBox: {
    backgroundColor: Colors.white,
    padding: 40,
    borderRadius: 24,
    width: "85%",
    alignItems: "center",
  },
  successIconWrapper: {
    marginBottom: 20,
  },
  successIconSvg: {
    width: 60,
    height: 60,
  },
  successTitle: {
    fontSize: 20,
    fontFamily: Fonts.bold,
    color: Colors.black,
    marginBottom: 10,
  },
  successSub: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 30,
  },
  primaryBtn1: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    width: "100%",
    alignItems: "center",
  },
  primaryBtn: {
    backgroundColor: Colors.ui.red,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    width: "100%",
    alignItems: "center",
  },
  primaryBtnText: {
    fontSize: 16,
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
  wrongIconWrapper: {
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
});
