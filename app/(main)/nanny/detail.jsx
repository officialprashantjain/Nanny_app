import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Modal,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

const { width } = Dimensions.get("window");

export default function NannyDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const nannyName = params.name || "Bessie Cooper";

  const [activeTab, setActiveTab] = useState("service"); // 'service', 'about', 'reviews'
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [selectedService, setSelectedService] = useState(null);

  // Booking & Calendar States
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

  const handleSlotConfirm = () => {
    if (!selectedTimeSlot) return;

    setShowTimeSlots(false);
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
    const formattedDateString = `${selectedFullDate.date} ${monthsShort[selectedFullDate.month]}`;

    // Route to request-book screen
    router.push({
      pathname: "/(main)/nanny/request-book",
      params: {
        nannyName,
        selectedDate: formattedDateString,
        selectedSlot: selectedTimeSlot,
      },
    });
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.headerSafeArea}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.push("/(main)/(tabs)/home")}
            style={styles.backButton}
          >
            <Image
              source={require("../../../assets/icons/left-arrow.svg")}
              style={styles.backIcon}
              tintColor={colors.white}
              contentFit="contain"
            />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Background & Overlapping Profile Icon */}
        <View style={styles.headerBackgroundContainer}>
          <Image
            source={require("../../../assets/icons/nanny-background.svg")}
            style={styles.headerBackground}
            contentFit="cover"
            preserveAspectRatio="none"
          />
          <View style={styles.profileIconWrapper}>
            <Image
              source={require("../../../assets/icons/nannny.svg")}
              style={styles.profileIcon}
              contentFit="contain"
            />
          </View>
        </View>

        {/* Nanny Info Card */}
        <View style={styles.nannyInfoCard}>
          <View style={styles.nameAndActionRow}>
            <Text style={styles.nannyNameText}>{nannyName}</Text>
            <TouchableOpacity style={styles.messageBtn}>
              <Text style={styles.messageBtnText}>Message</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.tagsRow}>
            <View style={styles.tagChip}>
              <Text style={styles.tagText}>4+ years of experience</Text>
            </View>
            <View style={styles.tagChip}>
              <Text style={styles.tagText}>0,2km away</Text>
            </View>
            <View style={styles.tagChip}>
              <Text style={styles.tagText}>Teacher degree</Text>
            </View>
          </View>

          {/* Tab Selection Row (Inline) */}
          <View style={styles.inlineTabWrapper}>
            <View style={styles.inlineTabRow}>
              <TouchableOpacity
                onPress={() => setActiveTab("service")}
                style={styles.inlineTabButton}
              >
                <Text
                  style={[
                    styles.inlineTabText,
                    activeTab === "service"
                      ? styles.activeTabText
                      : styles.inactiveTabText,
                  ]}
                >
                  Service
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setActiveTab("about")}
                style={styles.inlineTabButton}
              >
                <Text
                  style={[
                    styles.inlineTabText,
                    activeTab === "about"
                      ? styles.activeTabText
                      : styles.inactiveTabText,
                  ]}
                >
                  About
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setActiveTab("reviews")}
                style={styles.inlineTabButton}
              >
                <Text
                  style={[
                    styles.inlineTabText,
                    activeTab === "reviews"
                      ? styles.activeTabText
                      : styles.inactiveTabText,
                  ]}
                >
                  Reviews
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={[
                styles.tabIndicator,
                activeTab === "service" && { left: -105 },
                activeTab === "about" && { left: 0 },
                activeTab === "reviews" && { left: 105 },
              ]}
            />
          </View>
        </View>

        {/* Dynamic Tab Contents */}
        {activeTab === "service" ? (
          <View style={styles.serviceTabContainer}>
            {[1, 2, 3, 4].map((item) => (
              <View key={item} style={styles.serviceCard}>
                <View style={styles.serviceCardHeader}>
                  <View style={styles.serviceIconGroup}>
                    <TouchableOpacity
                      onPress={() => setSelectedService(item)}
                      style={[
                        styles.outerCircle,
                        selectedService !== item && { borderColor: "#CBD5E1" },
                      ]}
                    >
                      <View
                        style={[
                          styles.innerCircle,
                          selectedService !== item && {
                            backgroundColor: "transparent",
                            borderColor: "transparent",
                          },
                        ]}
                      />
                    </TouchableOpacity>
                    <View style={styles.serviceIconFrame}>
                      <Image
                        source={require("../../../assets/icons/calender.svg")}
                        style={styles.serviceCalendarIcon}
                        tintColor="#346960"
                      />
                    </View>
                  </View>
                  <View style={styles.serviceTitleCol}>
                    <Text style={styles.serviceMainTitle}>Babysitting</Text>
                    <Text style={styles.serviceSubTitle}>At your home</Text>
                  </View>
                </View>

                <View style={styles.rateRow}>
                  <Text style={styles.rateLabel}>General rate</Text>
                  <Text style={styles.rateValue}>₹30/hour</Text>
                </View>

                <View style={styles.agesSection}>
                  <Text style={styles.agesTitle}>Ages of Babies</Text>
                  <View style={styles.ageChipsRow}>
                    <View style={styles.ageChip}>
                      <Text style={styles.ageChipText}>Baby (0-12 mos)</Text>
                    </View>
                    <View style={styles.ageChip}>
                      <Text style={styles.ageChipText}>toddler(1-3 yrs)</Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        ) : activeTab === "about" ? (
          <View style={styles.aboutContainerCard}>
            <Text style={styles.aboutTitle}>About me</Text>

            <View style={styles.metaInfoRow}>
              <View style={styles.metaItem}>
                <Image
                  source={require("../../../assets/icons/calender.svg")}
                  style={styles.metaIcon}
                  tintColor="#334155"
                />
                <Text style={styles.metaText}>12 sep 1992</Text>
              </View>
              <View style={styles.metaItem}>
                <Image
                  source={require("../../../assets/icons/girl.svg")}
                  style={styles.metaIcon}
                  tintColor="#334155"
                />
                <Text style={styles.metaText}>Female</Text>
              </View>
            </View>

            <Text style={styles.aboutDescriptionText}>
              I've been caring for babies for over 4 years and have plenty of
              experience with little ones. Since I work from home, I'm available
              throughout the day, making it easy for me to support your family's
              needs. If you have any questions, feel free to reach out! 😊
            </Text>

            <View style={styles.skillsSection}>
              <Text style={styles.sectionHeading}>Caregiver skills</Text>
              <View style={styles.skillsChipsWrapper}>
                <View style={styles.skillChip}>
                  <Text style={styles.skillChipText}>Conflict resolution</Text>
                </View>
                <View style={styles.skillChip}>
                  <Text style={styles.skillChipText}>Homework Assistance</Text>
                </View>
                <View style={styles.skillChip}>
                  <Text style={styles.skillChipText}>
                    First aid and CPR Training
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.locationSection}>
              <Text style={styles.sectionHeading}>Location</Text>
              <Text style={styles.locationDetailText}>
                San Francisco, CA · 2.4 miles away
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.reviewsContainerCard}>
            {/* Review 1 */}
            <View style={styles.reviewBlock}>
              <View style={styles.reviewHeaderRow}>
                <View style={styles.reviewUserFrame}>
                  <Image
                    source={require("../../../assets/icons/user.svg")}
                    style={styles.reviewUserImg}
                    tintColor="#94A3B8"
                  />
                </View>
                <View style={styles.reviewMetaBlock}>
                  <Text style={styles.reviewerNameText}>Abram Carder</Text>
                  <Text style={styles.reviewTimeAgoText}>20h ago</Text>
                </View>
                <View style={styles.starsAlignRight}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Image
                      key={s}
                      source={require("../../../assets/icons/review-star.svg")}
                      style={styles.reviewStarIcon}
                      tintColor="#346960"
                    />
                  ))}
                </View>
              </View>
              <Text style={styles.reviewCommentParagraph}>
                We had a great experience with her as our babysitter. She is
                kind, attentive, and truly loves being around kids. She keeps
                everything organized and always makes sure our child is happy
                and safe.
              </Text>
            </View>

            {/* Review 2 */}
            <View style={styles.reviewBlock}>
              <View style={styles.reviewHeaderRow}>
                <View style={styles.reviewUserFrame}>
                  <Image
                    source={require("../../../assets/icons/user.svg")}
                    style={styles.reviewUserImg}
                    tintColor="#94A3B8"
                  />
                </View>
                <View style={styles.reviewMetaBlock}>
                  <Text style={styles.reviewerNameText}>Jaxson Lipshutz</Text>
                  <Text style={styles.reviewTimeAgoText}>20h ago</Text>
                </View>
                <View style={styles.starsAlignRight}>
                  {[1, 2, 3, 4].map((s) => (
                    <Image
                      key={s}
                      source={require("../../../assets/icons/review-star.svg")}
                      style={styles.reviewStarIcon}
                      tintColor="#346960"
                    />
                  ))}
                  <Image
                    source={require("../../../assets/icons/review-star.svg")}
                    style={styles.reviewStarIcon}
                    tintColor="#CBD5E1"
                  />
                </View>
              </View>
              <Text style={styles.reviewCommentParagraph}>
                Leaving your child with someone is not easy, but with her, we
                always felt stress-free. She treats kids like her own and
                creates a safe, loving environment.
              </Text>
            </View>

            {/* Review 3 */}
            <View style={styles.reviewBlock}>
              <View style={styles.reviewHeaderRow}>
                <View style={styles.reviewUserFrame}>
                  <Image
                    source={require("../../../assets/icons/user.svg")}
                    style={styles.reviewUserImg}
                    tintColor="#94A3B8"
                  />
                </View>
                <View style={styles.reviewMetaBlock}>
                  <Text style={styles.reviewerNameText}>Giana Aminoff</Text>
                  <Text style={styles.reviewTimeAgoText}>20h ago</Text>
                </View>
                <View style={styles.starsAlignRight}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Image
                      key={s}
                      source={require("../../../assets/icons/review-star.svg")}
                      style={styles.reviewStarIcon}
                      tintColor="#346960"
                    />
                  ))}
                </View>
              </View>
              <Text style={styles.reviewCommentParagraph}>
                Super sweet and caring babysitter ❤️ Kids love her!
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Footer Button Book Me */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.bookBtn}
          onPress={() => setShowCalendar(true)}
        >
          <Text style={styles.bookBtnText}>Book Me</Text>
        </TouchableOpacity>
      </View>

      {/* ----------------- DYNAMIC CALENDAR SELECT OVERLAY ----------------- */}
      <Modal visible={showCalendar} transparent={true} animationType="slide">
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setShowCalendar(false)}
        >
          <View style={styles.calendarModalContentBox}>
            <View style={styles.modalHandle} />
            <Text style={styles.calendarSheetTitle}>Choose Calendar Date</Text>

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

      {/* ----------------- TIME SLOT SELECT OVERLAY ----------------- */}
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

            <Text style={styles.slotsCategoryTitle}>Choose Available Slot</Text>
            <ScrollView
              contentContainerStyle={styles.slotsSelectionGridScroll}
              showsVerticalScrollIndicator={false}
            >
              {timeSlotsList.map((slot, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.slotOptionContainerCard,
                    selectedTimeSlot === slot && {
                      backgroundColor: colors.primary,
                      borderColor: colors.primary,
                    },
                  ]}
                  onPress={() => setSelectedTimeSlot(slot)}
                >
                  <Text
                    style={[
                      styles.slotOptionLabelText,
                      selectedTimeSlot === slot && { color: colors.white },
                    ]}
                  >
                    {slot}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity
              style={[
                styles.btnModalCloseCancel,
                !selectedTimeSlot && { opacity: 0.5 },
              ]}
              onPress={handleSlotConfirm}
              disabled={!selectedTimeSlot}
            >
              <Text style={styles.btnModalCloseCancelText}>Confirm Slot</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF6E6",
  },
  headerBackgroundContainer: {
    height: 220,
    width: "100%",
    position: "relative",
    marginBottom: 50,
  },
  headerBackground: {
    width: "100%",
    height: 220,
  },
  profileIconWrapper: {
    position: "absolute",
    bottom: -50,
    left: 24,
  },
  profileIcon: {
    width: 100,
    height: 100,
  },
  headerSafeArea: {
    zIndex: 10,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 5,
    marginRight: 12,
    gap: 8,
  },
  backIcon: {
    width: 14,
    height: 14,
  },
  backText: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    color: colors.description,
    fontWeight: "bold",
  },
  scrollContent: {
    paddingBottom: 150,
  },
  profileCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    shadowColor: "rgba(52, 64, 84, 0.08)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  profileHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  profileInfoRow: {
    flexDirection: "row",
    gap: 8,
    flex: 1,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#D7DFE9",
    overflow: "hidden",
  },
  avatar: {
    width: 48,
    height: 48,
  },
  textContainer: {
    flex: 1,
    gap: 2,
  },
  tutorName: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
    lineHeight: 20,
  },
  tutorTitle: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#64748B",
    lineHeight: 20,
  },
  ratingBadge: {
    backgroundColor: "#FFF7ED",
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#FF73A7",
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  starIcon: {
    width: 12,
    height: 12,
  },
  ratingText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#FF73A7",
    lineHeight: 20,
  },
  reviewsText: {
    color: "#FF73A7",
  },
  priceRow: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
  },
  currentPrice: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#346960",
    lineHeight: 20,
  },
  oldPrice: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#64748B",
    lineHeight: 20,
    textDecorationLine: "line-through",
  },
  separator: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 12,
  },
  bioText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#475569",
    lineHeight: 20,
  },
  nannyInfoCard: {
    paddingHorizontal: 24,
    gap: 24,
    marginBottom: 32,
  },
  nameAndActionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nannyNameText: {
    fontFamily: fonts.chocoShake,
    fontSize: 18,
    color: "#346960",
  },
  messageBtn: {
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#346960",
    justifyContent: "center",
    alignItems: "center",
  },
  messageBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: "#346960",
  },
  tagsRow: {
    flexDirection: "row",
    gap: 22,
    alignItems: "center",
  },
  tagChip: {
    paddingVertical: 8.6,
    paddingHorizontal: 8.6,
    borderRadius: 17,
    borderWidth: 0.86,
    borderColor: "rgba(102, 102, 102, 0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  tagText: {
    fontFamily: fonts.rubik,
    fontSize: 10,
    color: "#0F172A",
    textAlign: "center",
  },
  inlineTabWrapper: {
    alignSelf: "stretch",
    alignItems: "center",
    gap: 6,
  },
  inlineTabRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 60,
  },
  inlineTabButton: {
    paddingVertical: 4,
  },
  inlineTabText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    textAlign: "center",
  },
  activeTabText: {
    color: "#346960",
  },
  inactiveTabText: {
    color: "#0F172A",
  },
  tabIndicator: {
    width: 52,
    height: 3,
    backgroundColor: "#346960",
    borderRadius: 1.5,
    position: "relative",
  },
  aboutContainerCard: {
    backgroundColor: colors.background,
    borderRadius: 14,
    padding: 24,
    marginHorizontal: 24,
    marginBottom: 16,
  },
  aboutTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 18,
    color: "#346960",
    marginBottom: 16,
  },
  metaInfoRow: {
    flexDirection: "column",
    gap: 12,
    marginBottom: 24,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  metaIcon: {
    width: 18,
    height: 18,
  },
  metaText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#000000",
  },
  aboutDescriptionText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#000000",
    lineHeight: 20,
    marginBottom: 24,
  },
  skillsSection: {
    marginBottom: 20,
  },
  sectionHeading: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "500",
    color: "#000000",
    marginBottom: 12,
  },
  skillsChipsWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  skillChip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(102, 102, 102, 0.25)",
  },
  skillChipText: {
    fontFamily: fonts.rubik,
    fontSize: 11,
    color: "#0F172A",
  },
  locationSection: {
    marginTop: 8,
  },
  locationDetailText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#666666",
  },
  reviewsContainerCard: {
    backgroundColor: colors.background,
    borderRadius: 14,
    paddingHorizontal: 24,
    marginHorizontal: 24,
    paddingBottom: 16,
    marginBottom: 16,
    shadowColor: "rgba(52, 64, 84, 0.08)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  reviewBlock: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  reviewHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  reviewUserFrame: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#EEEEEE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  reviewUserImg: {
    width: 24,
    height: 24,
  },
  reviewMetaBlock: {
    flex: 1,
  },
  reviewerNameText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "500",
    color: "#000000",
  },
  reviewTimeAgoText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
    marginTop: 2,
  },
  starsAlignRight: {
    flexDirection: "row",
    gap: 2,
  },
  reviewStarIcon: {
    width: 14,
    height: 14,
  },
  reviewCommentParagraph: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#000000",
    lineHeight: 20,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 24,
    paddingBottom: Platform.OS === "ios" ? 84 : 74, // Lift the button while background stays at bottom
    backgroundColor: "#FFF6E6",
  },
  bookBtn: {
    backgroundColor: "#A87EE0",
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  bookBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 15,
    color: colors.white,
    fontWeight: "bold",
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "flex-end",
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
  modalHandle: {
    width: 60,
    height: 4,
    backgroundColor: "#E2E8F0",
    borderRadius: 100,
    alignSelf: "center",
    marginBottom: 20,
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
    borderColor: "#EEE7D4",
    padding: 8,
    alignSelf: "center",
  },
  monthChangeBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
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
    borderColor: "#EEE7D4",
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
    borderColor: colors.description,
    alignItems: "center",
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
  },
  btnModalCloseCancelText: {
    fontFamily: fonts.rubikBold,
    fontSize: 15,
    color: colors.white,
    fontWeight: "bold",
  },
  // Service Tab Styles
  serviceTabContainer: {
    gap: 16,
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  serviceCard: {
    width: "100%",
    padding: 24,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: "#7DABA0",
    backgroundColor: colors.background,
  },
  serviceCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    marginBottom: 20,
  },
  serviceIconGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  outerCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 0.85,
    borderColor: "#346960",
    justifyContent: "center",
    alignItems: "center",
  },
  innerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#346960",
    borderWidth: 0.85,
    borderColor: "#346960",
  },
  serviceIconFrame: {
    width: 18.5,
    height: 18.5,
    justifyContent: "center",
    alignItems: "center",
  },
  serviceCalendarIcon: {
    width: 14,
    height: 14,
  },
  serviceIconInner: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 18.5,
    height: 18.5,
    backgroundColor: "#346960",
  },
  dot: {
    position: "absolute",
    width: 2.3,
    height: 2.3,
    backgroundColor: "#346960",
  },
  serviceTitleCol: {
    gap: 2,
  },
  serviceMainTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    fontWeight: "500",
    color: "#0F172A",
    lineHeight: 20,
  },
  serviceSubTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 12,
    fontWeight: "500",
    color: "#346960",
    lineHeight: 20,
  },
  rateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 17,
  },
  rateLabel: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "400",
    color: "#0F172A",
    lineHeight: 20,
  },
  rateValue: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "400",
    color: "#346960",
    lineHeight: 20,
  },
  agesSection: {
    gap: 12,
  },
  agesTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    fontWeight: "500",
    color: "black",
    lineHeight: 20,
  },
  ageChipsRow: {
    flexDirection: "row",
    gap: 21,
    alignItems: "center",
  },
  ageChip: {
    height: 25,
    paddingHorizontal: 12,
    borderRadius: 17,
    borderWidth: 0.86,
    borderColor: "rgba(102, 102, 102, 0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  ageChipText: {
    fontFamily: fonts.rubik,
    fontSize: 10,
    color: "#0F172A",
    lineHeight: 17,
  },
});
