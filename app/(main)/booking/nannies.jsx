import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

const { width } = Dimensions.get("window");

export default function NannyBookingsListScreen() {
  const router = useRouter();
  const [activeSegment, setActiveSegment] = useState("All"); // 'All', 'Pending', 'Upcoming', 'Ongoing'

  // Seed list matching the exact mockups of the user's prompt!
  const nanniesBookingsSeed = [
    {
      id: "1",
      title: "Newborn and Infant care",
      status: "Open", // badge: Open
      badgeBg: "#A87EE0",
      badgeText: "#FFFFFF",
      date: "21 May 12:30-18:00",
      nannyName: "Bessie Cooper",
      price: "₹130",
      progress: 0.53, // green solid width portion
    },
    {
      id: "2",
      title: "Babysitting",
      status: "Pending", // badge: Pending
      badgeBg: "#F6F3F8",
      badgeText: "#A87EE0",
      date: "21 May 12:30-18:00",
      nannyName: "Ava Lee",
      price: "₹130",
      progress: 0.53,
      isMultiplePhotos: true,
    },
    {
      id: "3",
      title: "Newborn and Infant care",
      status: "Confirmed", // badge: Confirmed
      badgeBg: "#D2F2E6",
      badgeText: "#346960",
      date: "21 May 12:30-18:00",
      nannyName: "Bessie Cooper",
      price: "₹130",
      progress: 0.53,
    },
    {
      id: "4",
      title: "Babysitting",
      status: "Canceled", // badge: Canceled
      badgeBg: "#FACCCC",
      badgeText: "#FA5050",
      date: "21 May 12:30-18:00",
      nannyName: "Bessie Cooper",
      price: "₹130",
      progress: 0.53,
    },
  ];

  const filteredBookings = nanniesBookingsSeed.filter((b) => {
    if (activeSegment === "All") return true;
    return b.status === activeSegment;
  });

  return (
    <View style={styles.container}>
      {/* Pink-to-Red Linear Gradient background header */}
      <LinearGradient
        colors={["#F472B6", "#EF4444"]}
        style={styles.gradientHeader}
      />

      <SafeAreaView edges={["top"]} style={styles.headerSafeArea}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.replace("/(main)/booking")}
            style={styles.backButton}
          >
            <Image
              source={require("../../../assets/icons/backbutton-white.svg")}
              style={styles.backIcon}
              tintColor={colors.white}
              contentFit="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My bookings</Text>
        </View>
      </SafeAreaView>

      {/* Main card box containing filters and list */}
      <View style={styles.whiteBoxContainer}>
        {/* Horizontal tabs scroll view (All, Pending, Upcoming, Ongoing) */}
        <View style={styles.segmentsRow}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.segmentsScrollPadding}
          >
            {/* Tab: All */}
            <TouchableOpacity
              style={[
                styles.segmentTab,
                activeSegment === "All" && styles.segmentTabActive,
              ]}
              onPress={() => setActiveSegment("All")}
            >
              <Text
                style={[
                  styles.segmentTabText,
                  activeSegment === "All" && styles.segmentTabTextActive,
                ]}
              >
                All
              </Text>
            </TouchableOpacity>

            {/* Tab: Pending */}
            <TouchableOpacity
              style={[
                styles.segmentTab,
                activeSegment === "Pending" && styles.segmentTabActive,
              ]}
              onPress={() => setActiveSegment("Pending")}
            >
              <View style={styles.badgeWrapperRow}>
                <Text
                  style={[
                    styles.segmentTabText,
                    activeSegment === "Pending" && styles.segmentTabTextActive,
                  ]}
                >
                  Pending
                </Text>
                <View style={styles.counterDotPink}>
                  <Text style={styles.counterDotText}>1</Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* Tab: Upcoming */}
            <TouchableOpacity
              style={[
                styles.segmentTab,
                activeSegment === "Confirmed" && styles.segmentTabActive,
              ]}
              onPress={() => setActiveSegment("Confirmed")}
            >
              <View style={styles.badgeWrapperRow}>
                <Text
                  style={[
                    styles.segmentTabText,
                    activeSegment === "Confirmed" &&
                      styles.segmentTabTextActive,
                  ]}
                >
                  Upcoming
                </Text>
                <View style={styles.counterDotPink}>
                  <Text style={styles.counterDotText}>1</Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* Tab: Ongoing */}
            <TouchableOpacity
              style={[
                styles.segmentTab,
                activeSegment === "Open" && styles.segmentTabActive,
              ]}
              onPress={() => setActiveSegment("Open")}
            >
              <View style={styles.badgeWrapperRow}>
                <Text
                  style={[
                    styles.segmentTabText,
                    activeSegment === "Open" && styles.segmentTabTextActive,
                  ]}
                >
                  Ongoing
                </Text>
                <View style={styles.counterDotPink}>
                  <Text style={styles.counterDotText}>1</Text>
                </View>
              </View>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Content list */}
        <ScrollView
          contentContainerStyle={styles.bookingsListScroll}
          showsVerticalScrollIndicator={false}
        >
          {filteredBookings.length > 0 ? (
            filteredBookings.map((b) => (
              <View key={b.id} style={styles.bookingCard}>
                {/* Title & Status badge row */}
                <View style={styles.cardHeaderRow}>
                  <Text style={styles.cardTitleText}>{b.title}</Text>
                  <View
                    style={[
                      styles.statusBadgeFrame,
                      { backgroundColor: b.badgeBg },
                    ]}
                  >
                    <Text
                      style={[styles.statusBadgeText, { color: b.badgeText }]}
                    >
                      {b.status}
                    </Text>
                  </View>
                </View>

                {/* Date select row info */}
                <View style={styles.cardMetaRow}>
                  <Image
                    source={require("../../../assets/icons/calender.svg")}
                    style={styles.metaIcon}
                    tintColor="#666666"
                  />
                  <Text style={styles.metaDateText}>{b.date}</Text>
                </View>

                {/* Double avatar stacks or single avatar */}
                <View style={styles.avatarStackRow}>
                  {b.isMultiplePhotos ? (
                    <View style={styles.avatarStileBox}>
                      <Image
                        source={require("../../../assets/icons/user.svg")}
                        style={styles.tinyAvatarCircle}
                      />
                      <Image
                        source={require("../../../assets/icons/user.svg")}
                        style={[styles.tinyAvatarCircle, { marginLeft: -12 }]}
                      />
                    </View>
                  ) : (
                    <Image
                      source={require("../../../assets/icons/user.svg")}
                      style={styles.tinyAvatarCircleSolo}
                    />
                  )}
                </View>

                {/* Progress bar tracks */}
                <View style={styles.progressContainer}>
                  {/* Pink fade background bar */}
                  <View style={styles.pinkFadeTrack}>
                    {/* Active green progress bar overlay */}
                    <View
                      style={[
                        styles.greenActiveTrack,
                        { width: `${b.progress * 100}%` },
                      ]}
                    />
                  </View>
                </View>

                {/* Bessie Cooper Name & price row */}
                <View style={styles.nannyFooterRow}>
                  <View style={styles.nannyBioLeft}>
                    <Image
                      source={require("../../../assets/icons/nanny-image.svg")}
                      style={styles.smallFooterAvatar}
                    />
                    <Text style={styles.footerNannyName}>{b.nannyName}</Text>
                  </View>
                  <Text style={styles.footerPriceText}>{b.price}</Text>
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.emptyFeedText}>
              No bookings under {activeSegment} category.
            </Text>
          )}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF6E6",
  },
  gradientHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 220,
  },
  headerSafeArea: {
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
    color: colors.white,
    fontWeight: "bold",
    flex: 1,
  },
  whiteBoxContainer: {
    flex: 1,
    backgroundColor: "#FFF6E6",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: 20,
    paddingTop: 16,
    overflow: "hidden",
  },
  segmentsRow: {
    height: 48,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE7D4",
  },
  segmentsScrollPadding: {
    paddingHorizontal: 16,
    alignItems: "center",
    gap: 16,
  },
  segmentTab: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  segmentTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: "#346960",
  },
  segmentTabText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#000000",
  },
  segmentTabTextActive: {
    color: "#346960",
    fontWeight: "600",
  },
  badgeWrapperRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  counterDotPink: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#346960",
    justifyContent: "center",
    alignItems: "center",
  },
  counterDotText: {
    color: "#FFFFFF",
    fontSize: 7,
    fontWeight: "700",
  },
  bookingsListScroll: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },
  bookingCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(102, 102, 102, 0.5)",
    padding: 16,
    marginBottom: 20,
    shadowColor: "rgba(0,0,0,0.03)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  cardTitleText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#000000",
    fontWeight: "400",
    flex: 1,
  },
  statusBadgeFrame: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "rgba(0,0,0,0.1)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
  statusBadgeText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    fontWeight: "800",
  },
  cardMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  metaIcon: {
    width: 16,
    height: 16,
  },
  metaDateText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
  },
  avatarStackRow: {
    flexDirection: "row",
    marginBottom: 12,
  },
  avatarStileBox: {
    flexDirection: "row",
  },
  tinyAvatarCircle: {
    width: 23,
    height: 23,
    borderRadius: 11.5,
    backgroundColor: "#EEEEEE",
  },
  tinyAvatarCircleSolo: {
    width: 23,
    height: 23,
    borderRadius: 11.5,
    backgroundColor: "#EEEEEE",
  },
  progressContainer: {
    marginBottom: 16,
  },
  pinkFadeTrack: {
    width: "100%",
    height: 6,
    backgroundColor: "#FFE7E9",
    borderRadius: 3,
    overflow: "hidden",
  },
  greenActiveTrack: {
    height: "100%",
    backgroundColor: "#346960",
    borderRadius: 3,
  },
  nannyFooterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nannyBioLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  smallFooterAvatar: {
    width: 31,
    height: 31,
    borderRadius: 15.5,
    backgroundColor: "#EEEEEE",
  },
  footerNannyName: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#000000",
  },
  footerPriceText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#346960",
    fontWeight: "500",
  },
  emptyFeedText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#666666",
    textAlign: "center",
    marginTop: 40,
  },
});
