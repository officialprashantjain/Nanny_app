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
  Platform,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

const { width } = Dimensions.get("window");

export default function TutorsBookingScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [activeDropdownId, setActiveDropdownId] = useState(null);

  const getSubjectIcon = (subject) => {
    switch (subject) {
      case "Math Support":
        return require("../../../assets/icons/booking-course1.svg");
      case "Focus Session":
        return require("../../../assets/icons/booking-course2.svg");
      case "Behavior Guidance":
        return require("../../../assets/icons/booking-course3.svg");
      default:
        return null;
    }
  };

  // Modal / Sheet Overlays States
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState("Robert didn’t arrived");
  const [cancelComment, setCancelComment] = useState("");
  const [showCancelConfirmModal, setShowCancelConfirmModal] = useState(false);

  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState("Scam");
  const [showReportSuccessModal, setShowReportSuccessModal] = useState(false);

  // Custom Rating Modal States for Completed Past Sessions
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [commentText, setCommentText] = useState("");
  const [ratingTutorName, setRatingTutorName] = useState("");

  // Reschedule Calendar States (reused from schedule.jsx)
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

  // State-based Bookings list to support dynamic Cancellation & Rescheduling!
  const [bookingsList, setBookingsList] = useState([
    {
      id: "1",
      subject: "Math Support",
      tutor: "Ralph Edwards",
      date: "02 Feb 2024",
      status: "upcoming",
      gradient: ["#7421CF", "#9F54F8"],
      theme: "chemical",
    },
    {
      id: "2",
      subject: "Focus Session",
      tutor: "Robert Fox",
      date: "02 Feb 2024",
      status: "upcoming",
      gradient: ["#0980B8", "#61C2D2"],
      theme: "architect",
    },
    {
      id: "3",
      subject: "Behavior Guidance",
      tutor: "Albert Flores",
      date: "02 Feb 2024",
      status: "upcoming",
      gradient: ["#FF6773", "#FE8B6E"],
      theme: "math",
    },
  ]);

  const [pastBookings] = useState([
    {
      id: "4",
      subject: "Science Exploration",
      tutor: "Jane Cooper",
      date: "28 Jan 2024",
      status: "past",
      gradient: ["#10B981", "#34D399"],
      theme: "chemical",
    },
    {
      id: "5",
      subject: "English Support",
      tutor: "Robert Fox",
      date: "15 Jan 2024",
      status: "past",
      gradient: ["#F59E0B", "#FBBF24"],
      theme: "math",
    },
  ]);

  // Calendar Helpers (from schedule.jsx)
  const timeSlotsList = [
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

  const monthsList = [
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

  const daysList = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOffset = (year, month) => {
    const day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1;
  };

  const generateCalendarCells = (year, month) => {
    const offset = getFirstDayOffset(year, month);
    const daysInCurrentMonth = getDaysInMonth(year, month);
    const daysInPrevMonth = getDaysInMonth(year, month - 1);

    const cells = [];
    for (let i = offset - 1; i >= 0; i--) {
      cells.push({
        date: daysInPrevMonth - i,
        isCurrentMonth: false,
        month: month === 0 ? 11 : month - 1,
        year: month === 0 ? year - 1 : year,
      });
    }
    for (let i = 1; i <= daysInCurrentMonth; i++) {
      cells.push({
        date: i,
        isCurrentMonth: true,
        month: month,
        year: year,
      });
    }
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
    return `${daysOfWeek[d.getDay()]}, ${fullDate.date} ${monthsName[fullDate.month]}`;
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

  const handleRescheduleConfirm = (slot) => {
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
    const formattedRescheduledDate = `${selectedFullDate.date} ${monthsShort[selectedFullDate.month]} ${selectedFullDate.year}`;

    // Update booking in local list
    if (selectedBooking) {
      setBookingsList((prev) =>
        prev.map((b) =>
          b.id === selectedBooking.id
            ? { ...b, date: formattedRescheduledDate }
            : b,
        ),
      );
    }

    setShowTimeSlots(false);
    setSelectedBooking(null);
    setActiveDropdownId(null);
    alert("Session Rescheduled successfully!");
  };

  // List Filters
  const displayedBookings = bookingsList.filter(
    (b) =>
      b.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.tutor.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const displayedPastBookings = pastBookings.filter(
    (b) =>
      b.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.tutor.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Triggers
  const handleCancelSubmit = () => {
    if (selectedBooking) {
      setBookingsList((prev) =>
        prev.filter((b) => b.id !== selectedBooking.id),
      );
    }
    setShowCancelConfirmModal(false);
    setShowCancelModal(false);
    setSelectedBooking(null);
    setActiveDropdownId(null);
    alert("Session Cancelled successfully!");
  };

  const handleReportSubmit = () => {
    setShowReportModal(false);
    setShowReportSuccessModal(true);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Pressable
        style={{ flex: 1 }}
        onPress={() => {
          if (activeDropdownId) setActiveDropdownId(null);
        }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.replace("/(main)/booking")}
            style={styles.backBtnWrapper}
          >
            <Image
              source={require("../../../assets/icons/left-arrow.svg")}
              style={styles.headerBackIcon}
              tintColor="#0F172A"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitleText}>My Sessions</Text>
        </View>

        {/* Search Box & Booking label */}
        <View style={styles.searchHeaderSection}>
          <Text style={styles.bookingTitleChoco}>Bookings</Text>
          <View style={styles.searchBarRow}>
            <Image
              source={require("../../../assets/icons/search.svg")}
              style={styles.searchIconSymbol}
              tintColor="#666666"
            />
            <TextInput
              style={styles.searchFieldInput}
              placeholder="Search tutor bookings..."
              placeholderTextColor="#666666"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Segment Upcoming & Past Toggles */}
        <View style={styles.tabToggleRow}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === "upcoming" && styles.tabButtonActive,
            ]}
            onPress={() => {
              setActiveTab("upcoming");
              setActiveDropdownId(null);
            }}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTab === "upcoming" && styles.tabButtonTextActive,
              ]}
            >
              Upcoming
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === "past" && styles.tabButtonActive,
            ]}
            onPress={() => {
              setActiveTab("past");
              setActiveDropdownId(null);
            }}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeTab === "past" && styles.tabButtonTextActive,
              ]}
            >
              Past
            </Text>
          </TouchableOpacity>
        </View>

        {/* Active Booking feed List */}
        <ScrollView
          contentContainerStyle={styles.bookingsListScroll}
          showsVerticalScrollIndicator={false}
        >
          {activeTab === "upcoming" ? (
            displayedBookings.length > 0 ? (
              displayedBookings.map((b) => (
                <View
                  key={b.id}
                  style={[
                    styles.sessionCardWrapper,
                    activeDropdownId === b.id && { zIndex: 100 },
                  ]}
                >
                  <View style={styles.sessionCard}>
                    <View style={styles.sessionLeftColumn}>
                      {/* Dynamic Avatar icon */}
                      {getSubjectIcon(b.subject) ? (
                        <Image
                          source={getSubjectIcon(b.subject)}
                          style={{ width: 44, height: 44 }}
                          contentFit="contain"
                        />
                      ) : (
                        <View
                          style={[
                            styles.iconCircleAvatar,
                            { backgroundColor: b.gradient[0] },
                          ]}
                        >
                          <Text style={styles.iconCircleText}>
                            {b.subject.charAt(0)}
                          </Text>
                        </View>
                      )}
                      <View style={styles.sessionMetaDetails}>
                        <Text style={styles.sessionSubjectText}>
                          {b.subject}
                        </Text>
                        <Text style={styles.sessionInstructorText}>
                          {b.tutor} · {b.date}
                        </Text>
                      </View>
                    </View>

                    {/* Three dot actions indicator */}
                    <TouchableOpacity
                      style={styles.threeDotsBtn}
                      onPress={() => {
                        setSelectedBooking(b);
                        setActiveDropdownId(
                          activeDropdownId === b.id ? null : b.id,
                        );
                      }}
                    >
                      <Text style={styles.threeDotsLabel}>⋮</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Floating Dropdown Actions Overlay Menu list (Near selected item) */}
                  {activeDropdownId === b.id && (
                    <View style={styles.floatingDropdownMenu}>
                      <TouchableOpacity
                        style={styles.dropdownMenuItem}
                        onPress={() => {
                          setActiveDropdownId(null);
                          router.push("/(main)/messages/active_call");
                        }}
                      >
                        <Image
                          source={require("../../../assets/icons/start.svg")}
                          style={styles.dropdownMenuIcon}
                          tintColor="#334155"
                        />
                        <Text style={styles.dropdownMenuLabel}>Start</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.dropdownMenuItem}
                        onPress={() => {
                          setShowCalendar(true);
                        }}
                      >
                        <Image
                          source={require("../../../assets/icons/calender.svg")}
                          style={styles.dropdownMenuIcon}
                          tintColor="#334155"
                        />
                        <Text style={styles.dropdownMenuLabel}>Reschedule</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.dropdownMenuItem}
                        onPress={() => {
                          setShowCancelModal(true);
                        }}
                      >
                        <Text style={styles.dropdownMenuIconText}>✕</Text>
                        <Text style={styles.dropdownMenuLabel}>Cancel</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[
                          styles.dropdownMenuItem,
                          { borderBottomWidth: 0 },
                        ]}
                        onPress={() => {
                          setShowReportModal(true);
                        }}
                      >
                        <Image
                          source={require("../../../assets/icons/notification.svg")}
                          style={styles.dropdownMenuIcon}
                          tintColor="#334155"
                        />
                        <Text style={styles.dropdownMenuLabel}>Report</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              ))
            ) : (
              <Text style={styles.emptyFeedText}>
                No upcoming bookings matching query.
              </Text>
            )
          ) : displayedPastBookings.length > 0 ? (
            displayedPastBookings.map((b) => (
              <View
                key={b.id}
                style={[
                  styles.sessionCardWrapper,
                  activeDropdownId === b.id && { zIndex: 100 },
                ]}
              >
                <View style={styles.sessionCard}>
                  <View style={styles.sessionLeftColumn}>
                    {getSubjectIcon(b.subject) ? (
                      <Image
                        source={getSubjectIcon(b.subject)}
                        style={{ width: 44, height: 44 }}
                        contentFit="contain"
                      />
                    ) : (
                      <View
                        style={[
                          styles.iconCircleAvatar,
                          { backgroundColor: b.gradient[0] },
                        ]}
                      >
                        <Text style={styles.iconCircleText}>
                          {b.subject.charAt(0)}
                        </Text>
                      </View>
                    )}
                    <View style={styles.sessionMetaDetails}>
                      <Text style={styles.sessionSubjectText}>{b.subject}</Text>
                      <Text style={styles.sessionInstructorText}>
                        {b.tutor} · {b.date}
                      </Text>
                    </View>
                  </View>

                  {/* Three dot actions indicator */}
                  <TouchableOpacity
                    style={styles.threeDotsBtn}
                    onPress={() => {
                      setSelectedBooking(b);
                      setActiveDropdownId(
                        activeDropdownId === b.id ? null : b.id,
                      );
                    }}
                  >
                    <Text style={styles.threeDotsLabel}>⋮</Text>
                  </TouchableOpacity>
                </View>

                {/* Floating Dropdown Actions Overlay Menu list for completed past sessions */}
                {activeDropdownId === b.id && (
                  <View style={[styles.floatingDropdownMenu, { height: 95 }]}>
                    <TouchableOpacity
                      style={styles.dropdownMenuItem}
                      onPress={() => {
                        setRatingTutorName(b.tutor);
                        setActiveDropdownId(null);
                        setRating(5);
                        setCommentText("");
                        setShowRatingModal(true);
                      }}
                    >
                      <Image
                        source={require("../../../assets/icons/start.svg")}
                        style={styles.dropdownMenuIcon}
                        tintColor="#334155"
                      />
                      <Text style={styles.dropdownMenuLabel}>
                        Rate {b.tutor.split(" ")[0]}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.dropdownMenuItem,
                        { borderBottomWidth: 0 },
                      ]}
                      onPress={() => {
                        setShowReportModal(true);
                      }}
                    >
                      <Image
                        source={require("../../../assets/icons/notification.svg")}
                        style={styles.dropdownMenuIcon}
                        tintColor="#334155"
                      />
                      <Text style={styles.dropdownMenuLabel}>Report</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ))
          ) : (
            <Text style={styles.emptyFeedText}>No past sessions found.</Text>
          )}
        </ScrollView>
      </Pressable>

      {/* ----------------- REPORT SESSION OVERLAY SHEET (STEP 1) ----------------- */}
      <Modal visible={showReportModal} transparent={true} animationType="slide">
        <View style={styles.modalBackdrop}>
          <TouchableOpacity
            style={StyleSheet.absoluteFillObject}
            onPress={() => setShowReportModal(false)}
          />
          <View style={styles.sheetOverlayContainer}>
            <View style={styles.modalHandle} />
            <View style={styles.sheetTitleRow}>
              <Text style={styles.sheetHeaderTitleChoco}>Report Session</Text>
              <TouchableOpacity onPress={() => setShowReportModal(false)}>
                <Text style={styles.closeBtnCross}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Choose Report reason dropdown picker mock */}
            <View style={styles.pickerSectionWrapper}>
              <Text style={styles.pickerLabel}>Choose a reason</Text>
              <View style={styles.mockPickerSelectBox}>
                <Text style={styles.mockPickerValText}>{reportReason}</Text>
                <Image
                  source={require("../../../assets/icons/arrow-black.svg")}
                  style={styles.pickerDropArrow}
                  tintColor="#64748B"
                />
              </View>
              {/* Optional reason choices selector */}
              <View style={styles.fastReasonsRow}>
                {["Scam", "Harassment", "Absent", "Other"].map((reason) => (
                  <TouchableOpacity
                    key={reason}
                    style={[
                      styles.reasonChip,
                      reportReason === reason && styles.reasonChipActive,
                    ]}
                    onPress={() => setReportReason(reason)}
                  >
                    <Text
                      style={[
                        styles.reasonChipText,
                        reportReason === reason && styles.reasonChipTextActive,
                      ]}
                    >
                      {reason}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Footers */}
            <View style={styles.dualButtonsRowDock}>
              <TouchableOpacity
                style={styles.btnSecondarySmall}
                onPress={() => setShowReportModal(false)}
              >
                <Text style={styles.btnSecondaryText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btnPrimarySmallPurple}
                onPress={handleReportSubmit}
              >
                <Text style={styles.btnPrimaryText}>Submit Review</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ----------------- REPORT SUCCESS OVERLAY SHEET (STEP 2) ----------------- */}
      <Modal
        visible={showReportSuccessModal}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.successSheetBox}>
            <View style={styles.modalHandle} />

            <View style={styles.successGreenBadgeCircle}>
              <Text style={styles.successCheckSymbol}>✓</Text>
            </View>

            <View style={styles.successMetaDetails}>
              <Text style={styles.successTitleChoco}>Report Submitted</Text>
              <Text style={styles.successSubtextParagraph}>
                Your feedback has been submitted successfully. We’ll look into
                this and update you the outcomes.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.fullWidthPurpleBtn}
              onPress={() => {
                setShowReportSuccessModal(false);
                setSelectedBooking(null);
                setActiveDropdownId(null);
              }}
            >
              <Text style={styles.fullWidthPurpleBtnText}>Check Out</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ----------------- CANCEL SESSION OVERLAY SHEET (STEP 1) ----------------- */}
      <Modal visible={showCancelModal} transparent={true} animationType="slide">
        <View style={styles.modalBackdrop}>
          <TouchableOpacity
            style={StyleSheet.absoluteFillObject}
            onPress={() => setShowCancelModal(false)}
          />
          <View style={[styles.sheetOverlayContainer, { height: "auto" }]}>
            <View style={styles.modalHandle} />
            <View style={styles.sheetTitleRow}>
              <Text style={styles.sheetHeaderTitleChoco}>Cancel Session</Text>
              <TouchableOpacity onPress={() => setShowCancelModal(false)}>
                <Text style={styles.closeBtnCross}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Choose Cancellation reason dropdown picker mock */}
            <View style={styles.pickerSectionWrapper}>
              <Text style={styles.pickerLabel}>Choose a reason</Text>
              <View style={styles.mockPickerSelectBox}>
                <Text style={styles.mockPickerValText}>{cancelReason}</Text>
                <Image
                  source={require("../../../assets/icons/arrow-black.svg")}
                  style={styles.pickerDropArrow}
                  tintColor="#64748B"
                />
              </View>
              <View style={styles.fastReasonsRow}>
                {[
                  "Robert didn’t arrived",
                  "Emergency",
                  "Rescheduled",
                  "Other",
                ].map((r) => (
                  <TouchableOpacity
                    key={r}
                    style={[
                      styles.reasonChip,
                      cancelReason === r && styles.reasonChipActive,
                    ]}
                    onPress={() => setCancelReason(r)}
                  >
                    <Text
                      style={[
                        styles.reasonChipText,
                        cancelReason === r && styles.reasonChipTextActive,
                      ]}
                    >
                      {r}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Comment Section Textarea block */}
            <View style={styles.commentTextareaWrapper}>
              <Text style={styles.textareaLabel}>Comment</Text>
              <TextInput
                style={styles.textareaFieldInput}
                multiline={true}
                numberOfLines={3}
                placeholder="e.g. Norman was good and assisted beautifully but didn’t arrive on time..."
                placeholderTextColor="#94A3B8"
                value={cancelComment}
                onChangeText={setCancelComment}
              />
            </View>

            {/* Red Action Trigger Button */}
            <TouchableOpacity
              style={styles.fullWidthRedBtn}
              onPress={() => {
                setShowCancelModal(false);
                setShowCancelConfirmModal(true);
              }}
            >
              <Text style={styles.fullWidthRedBtnText}>Continue to Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ----------------- CANCEL CONFIRMATION OVERLAY SHEET (STEP 2) ----------------- */}
      <Modal
        visible={showCancelConfirmModal}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalBackdrop}>
          <TouchableOpacity
            style={StyleSheet.absoluteFillObject}
            onPress={() => setShowCancelConfirmModal(false)}
          />
          <View style={[styles.sheetOverlayContainer, { height: "auto" }]}>
            <View style={styles.modalHandle} />
            <View style={styles.sheetTitleRow}>
              <Text style={styles.sheetHeaderTitleChoco}>Cancel Session</Text>
              <TouchableOpacity
                onPress={() => setShowCancelConfirmModal(false)}
              >
                <Text style={styles.closeBtnCross}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cancellationWarningParaWrapper}>
              <Text style={styles.cancellationWarningText}>
                Teacher will review your cancellation request. If approved,
                you'll receive a refund with a 15% cancellation fee deducted.
              </Text>
            </View>

            {/* Solid Confirm Action Trigger */}
            <TouchableOpacity
              style={styles.fullWidthRedBtn}
              onPress={handleCancelSubmit}
            >
              <Text style={styles.fullWidthRedBtnText}>Confirm to Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ----------------- DYNAMIC CALENDAR SELECT (RESCHEDULE OVERLAY) ----------------- */}
      <Modal visible={showCalendar} transparent={true} animationType="slide">
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setShowCalendar(false)}
        >
          <View style={styles.calendarModalContentBox}>
            <View style={styles.modalHandle} />
            <Text style={styles.calendarSheetTitle}>Reschedule Date</Text>

            <View style={styles.calendarHeaderRow}>
              <TouchableOpacity
                style={styles.monthChangeBtn}
                onPress={handlePrevMonth}
              >
                <Image
                  source={require("../../../assets/icons/left-arrow.svg")}
                  style={styles.monthNavArrowImg}
                  tintColor="#FFFFFF"
                />
              </TouchableOpacity>
              <Text style={styles.monthLabelHeaderText}>
                {monthsList[currentMonth]}
              </Text>
              <TouchableOpacity
                style={styles.monthChangeBtn}
                onPress={handleNextMonth}
              >
                <Image
                  source={require("../../../assets/icons/left-arrow.svg")}
                  style={[
                    styles.monthNavArrowImg,
                    { transform: [{ rotate: "180deg" }] },
                  ]}
                  tintColor="#FFFFFF"
                />
              </TouchableOpacity>
            </View>

            <View style={styles.daysHeadingRow}>
              {daysList.map((d) => (
                <Text key={d} style={styles.dayCellHeadingText}>
                  {d}
                </Text>
              ))}
            </View>

            <View style={styles.datesGridWrapperFlex}>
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
                        styles.dateItemCellButton,
                        isSelected &&
                          cell.isCurrentMonth &&
                          styles.selectedDateItemCell,
                        !cell.isCurrentMonth && styles.disabledDateItemCell,
                      ]}
                      onPress={() => {
                        if (cell.isCurrentMonth) {
                          handleDateSelect(cell);
                        }
                      }}
                    >
                      <Text
                        style={[
                          styles.dateCellLabelNumber,
                          isSelected &&
                            cell.isCurrentMonth &&
                            styles.selectedDateCellText,
                          !cell.isCurrentMonth && styles.disabledDateCellText,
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
        </TouchableOpacity>
      </Modal>

      {/* ----------------- TIME SLOT SELECT (RESCHEDULE OVERLAY) ----------------- */}
      <Modal visible={showTimeSlots} transparent={true} animationType="slide">
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setShowTimeSlots(false)}
        >
          <View style={styles.calendarModalContentBox}>
            <View style={styles.modalHandle} />

            <View style={styles.rescheduleHeaderRow}>
              <View style={styles.calendarCircleIconFrame}>
                <Image
                  source={require("../../../assets/icons/calender.svg")}
                  style={styles.tinyReschedIcon}
                  tintColor="#FF73A7"
                />
              </View>
              <Text style={styles.rescheduleDateHeaderTitle}>
                {formatSelectedDateHeader(selectedFullDate)}
              </Text>
            </View>

            <Text style={styles.slotsCategoryTitle}>
              Choose Reschedule Slot
            </Text>
            <ScrollView
              contentContainerStyle={styles.slotsSelectionGridScroll}
              showsVerticalScrollIndicator={false}
            >
              {timeSlotsList.map((slot, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.slotOptionContainerCard}
                  onPress={() => handleRescheduleConfirm(slot)}
                >
                  <Text style={styles.slotOptionLabelText}>{slot}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity
              style={styles.btnModalCloseCancel}
              onPress={() => setShowTimeSlots(false)}
            >
              <Text style={styles.btnModalCloseCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* ----------------- CUSTOM RATING OVERLAY SHEET ----------------- */}
      <Modal visible={showRatingModal} transparent={true} animationType="slide">
        <View style={styles.modalBackdrop}>
          <TouchableOpacity
            style={StyleSheet.absoluteFillObject}
            onPress={() => setShowRatingModal(false)}
          />
          <View style={[styles.sheetOverlayContainer, { height: "auto" }]}>
            <View style={styles.modalHandle} />
            <View style={styles.sheetTitleRow}>
              <Text style={styles.sheetHeaderTitleChoco}>Rate Experience</Text>
              <TouchableOpacity onPress={() => setShowRatingModal(false)}>
                <Text style={styles.closeBtnCross}>✕</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.modalSubtitleText}>
              How would you rate your overall experience with {ratingTutorName}?
            </Text>

            <View style={styles.starsContainer}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity key={star} onPress={() => setRating(star)}>
                  <Image
                    source={require("../../../assets/icons/review-star.svg")}
                    style={styles.starIcon}
                    tintColor={rating >= star ? "#FF73A7" : "#E5E7EB"}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.commentTextareaWrapper}>
              <Text style={styles.textareaLabel}>Review It</Text>
              <TextInput
                style={styles.textareaFieldInput}
                multiline={true}
                numberOfLines={4}
                placeholder="e.g. Norman was good and assiste..."
                placeholderTextColor="#94A3B8"
                value={commentText}
                onChangeText={setCommentText}
              />
            </View>

            {/* Modal footer containing only Submit Review button */}
            <TouchableOpacity
              style={styles.fullWidthPurpleBtnRating}
              onPress={() => {
                setShowRatingModal(false);
                router.push("/(main)/(tabs)/home");
              }}
            >
              <Text style={styles.fullWidthPurpleBtnText}>Submit Review</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF6E6",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE7D4",
  },
  backBtnWrapper: {
    padding: 6,
    marginRight: 12,
  },
  headerBackIcon: {
    width: 16,
    height: 16,
  },
  headerTitleText: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    fontWeight: "bold",
    color: "#0F172A",
  },
  bookingTitleChoco: {
    fontFamily: fonts.chocoShake,
    fontSize: 24,
    color: "#346960",
    marginBottom: 12,
  },
  searchHeaderSection: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 12,
  },
  searchBarRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    height: 44,
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#EEE7D4",
    gap: 10,
    shadowColor: "rgba(0,0,0,0.04)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
  searchIconSymbol: {
    width: 18,
    height: 18,
  },
  searchFieldInput: {
    flex: 1,
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
  },
  tabToggleRow: {
    flexDirection: "row",
    backgroundColor: "#EEE7D4",
    borderRadius: 10,
    marginHorizontal: 24,
    padding: 4,
    marginBottom: 16,
    gap: 4,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 8,
  },
  tabButtonActive: {
    backgroundColor: colors.white,
    shadowColor: "rgba(0, 0, 0, 0.08)",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 2,
  },
  tabButtonText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#666666",
  },
  tabButtonTextActive: {
    color: "#0F172A",
    fontWeight: "600",
  },
  bookingsListScroll: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  sessionCardWrapper: {
    position: "relative",
    marginBottom: 12,
    zIndex: 5,
  },
  sessionCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#EEE7D4",
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "rgba(52, 64, 84, 0.06)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
  sessionLeftColumn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconCircleAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  iconCircleText: {
    fontFamily: fonts.rubik,
    fontSize: 18,
    fontWeight: "700",
    color: colors.white,
  },
  sessionMetaDetails: {
    justifyContent: "center",
  },
  sessionSubjectText: {
    fontFamily: fonts.rubik,
    fontSize: 15,
    fontWeight: "700",
    color: "#1E293B",
  },
  sessionInstructorText: {
    fontFamily: fonts.rubik,
    fontSize: 11,
    color: "#475569",
    marginTop: 2,
  },
  threeDotsBtn: {
    padding: 8,
  },
  threeDotsLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#334155",
  },
  emptyFeedText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#666666",
    textAlign: "center",
    marginTop: 40,
  },
  floatingDropdownMenu: {
    position: "absolute",
    right: 12,
    top: 50,
    width: 150,
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#EEE7D4",
    paddingVertical: 6,
    shadowColor: "rgba(0, 0, 0, 0.12)",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 999,
  },
  dropdownMenuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    gap: 10,
  },
  dropdownMenuIcon: {
    width: 14,
    height: 14,
  },
  dropdownMenuIconText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#334155",
    width: 14,
    textAlign: "center",
  },
  dropdownMenuLabel: {
    fontFamily: fonts.rubik,
    fontSize: 13,
    color: "#334155",
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "flex-end",
  },
  sheetOverlayContainer: {
    backgroundColor: "#FFF6E6",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: Platform.OS === "ios" ? 30 : 20,
    height: 330,
  },
  modalHandle: {
    width: 60,
    height: 4,
    backgroundColor: "#E2E8F0",
    borderRadius: 100,
    alignSelf: "center",
    marginBottom: 20,
  },
  sheetTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sheetHeaderTitleChoco: {
    fontFamily: fonts.chocoShake,
    fontSize: 18,
    color: "#0F172A",
  },
  closeBtnCross: {
    fontSize: 16,
    color: "#475569",
    padding: 4,
  },
  pickerSectionWrapper: {
    marginBottom: 20,
  },
  pickerLabel: {
    fontFamily: fonts.rubik,
    fontSize: 13,
    color: "#0F172A",
    fontWeight: "500",
    marginBottom: 6,
  },
  mockPickerSelectBox: {
    backgroundColor: colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#EEE7D4",
    height: 44,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "rgba(16, 24, 40, 0.04)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
  mockPickerValText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#666666",
  },
  pickerDropArrow: {
    width: 10,
    height: 10,
    transform: [{ rotate: "90deg" }],
  },
  fastReasonsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
  },
  reasonChip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "#E2E8F0",
    borderRadius: 20,
  },
  reasonChipActive: {
    backgroundColor: "#346960",
  },
  reasonChipText: {
    fontFamily: fonts.rubik,
    fontSize: 11,
    color: "#475569",
  },
  reasonChipTextActive: {
    color: colors.white,
    fontWeight: "600",
  },
  dualButtonsRowDock: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    paddingTop: 16,
    gap: 12,
  },
  btnSecondarySmall: {
    flex: 1,
    height: 55,
    backgroundColor: colors.white,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: colors.description,
    justifyContent: "center",
    alignItems: "center",
  },
  btnSecondaryText: {
    fontFamily: fonts.rubikBold,
    fontSize: 15,
    fontWeight: "bold",
    color: colors.description,
  },
  btnPrimarySmallPurple: {
    flex: 1,
    height: 55,
    backgroundColor: colors.secondary,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  btnPrimaryText: {
    fontFamily: fonts.rubikBold,
    fontSize: 15,
    fontWeight: "bold",
    color: colors.white,
  },
  successSheetBox: {
    backgroundColor: "#FFF6E6",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: Platform.OS === "ios" ? 30 : 20,
    alignItems: "center",
    height: 330,
  },
  successGreenBadgeCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#27AE60",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 16,
  },
  successCheckSymbol: {
    fontSize: 28,
    color: colors.white,
    fontWeight: "900",
  },
  successMetaDetails: {
    alignItems: "center",
    marginBottom: 24,
  },
  successTitleChoco: {
    fontFamily: fonts.chocoShake,
    fontSize: 20,
    color: "#346960",
    marginBottom: 8,
  },
  successSubtextParagraph: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#475569",
    textAlign: "center",
    lineHeight: 18,
    paddingHorizontal: 12,
  },
  fullWidthPurpleBtn: {
    alignSelf: "stretch",
    height: 55,
    backgroundColor: colors.secondary,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  fullWidthPurpleBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 15,
    fontWeight: "bold",
    color: colors.white,
  },
  commentTextareaWrapper: {
    marginBottom: 20,
  },
  textareaLabel: {
    fontFamily: fonts.rubik,
    fontSize: 13,
    color: "#0F172A",
    fontWeight: "500",
    marginBottom: 6,
  },
  textareaFieldInput: {
    backgroundColor: colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#EEE7D4",
    padding: 12,
    height: 70,
    fontFamily: fonts.rubik,
    fontSize: 13,
    color: "#0F172A",
    textAlignVertical: "top",
  },
  fullWidthRedBtn: {
    alignSelf: "stretch",
    height: 55,
    backgroundColor: "#F77171",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 60,
  },
  fullWidthRedBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    fontWeight: "bold",
    color: colors.white,
  },
  cancellationWarningParaWrapper: {
    marginBottom: 24,
  },
  cancellationWarningText: {
    fontFamily: fonts.rubik,
    fontSize: 13,
    color: "#475569",
    lineHeight: 20,
    textAlign: "center",
  },
  calendarModalContentBox: {
    backgroundColor: "#FFF6E6",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: Platform.OS === "ios" ? 30 : 20,
    alignSelf: "stretch",
    marginTop: "auto",
  },
  calendarSheetTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 18,
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 16,
  },
  calendarHeaderRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
    backgroundColor: colors.background,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#666666",
    padding: 8,
    alignSelf: "center",
  },
  monthChangeBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#346960",
    backgroundColor: "#346960",
    justifyContent: "center",
    alignItems: "center",
  },
  monthNavArrowImg: {
    width: 12,
    height: 12,
  },
  monthLabelHeaderText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: "#0F172A",
    fontWeight: "500",
    minWidth: 100,
    textAlign: "center",
  },
  daysHeadingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  dayCellHeadingText: {
    width: 44,
    textAlign: "center",
    fontFamily: fonts.rubik,
    fontSize: 13,
    color: "#1E293B",
    fontWeight: "600",
  },
  datesGridWrapperFlex: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    marginBottom: 16,
  },
  dateItemCellButton: {
    width: (width - 48) / 7,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  selectedDateItemCell: {
    backgroundColor: "#346960",
    borderRadius: 10,
  },
  disabledDateItemCell: {
    opacity: 0.3,
  },
  dateCellLabelNumber: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#1E293B",
  },
  selectedDateCellText: {
    color: colors.white,
    fontWeight: "700",
  },
  disabledDateCellText: {
    color: "#94A3B8",
  },
  rescheduleHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#666666",
    padding: 8,
    marginBottom: 16,
    gap: 8,
  },
  calendarCircleIconFrame: {
    padding: 8,
    backgroundColor: "rgba(255, 115, 167, 0.2)",
    borderRadius: 100,
  },
  tinyReschedIcon: {
    width: 14,
    height: 14,
  },
  rescheduleDateHeaderTitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
    fontWeight: "600",
  },
  slotsCategoryTitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 12,
  },
  slotsSelectionGridScroll: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  slotOptionContainerCard: {
    width: (width - 64) / 2,
    paddingVertical: 10,
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    alignItems: "center",
    shadowColor: "rgba(52, 64, 84, 0.05)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
  slotOptionLabelText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
    fontWeight: "600",
  },
  btnModalCloseCancel: {
    alignSelf: "stretch",
    height: 55,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 60,
  },
  btnModalCloseCancelText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: colors.white,
    fontWeight: "bold",
  },
  fullWidthPurpleBtnRating: {
    alignSelf: "stretch",
    height: 55,
    backgroundColor: colors.secondary,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: Platform.OS === "ios" ? 40 : 20,
  },
  starsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginVertical: 20,
  },
  starIcon: {
    width: 32,
    height: 32,
  },
  modalSubtitleText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#475569",
    textAlign: "center",
    marginBottom: 15,
    lineHeight: 20,
  },
});
