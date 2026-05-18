import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { CustomImage as Image } from "../../../components/CustomImage";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function NotificationsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("unread");

  const notifications = [
    {
      id: "1",
      sender: "Robert Fox",
      message: "is coming to your selected place for the session.",
      time: "3h ago",
      type: "info",
      avatar: require("../../../assets/icons/nanny-image.svg"),
      unread: true,
    },
    {
      id: "2",
      sender: "Live Session",
      message: "with Robert Fox starts in 30 minutes. Get ready!",
      time: "Monday, 11:30 am",
      type: "success",
      avatar: require("../../../assets/icons/nanny-image.svg"),
      unread: true,
    },
    {
      id: "3",
      sender: "Your session",
      message: "with Robert Fox on 01 Jul, 12:00-1:00 has been cancelled",
      time: "1w ago",
      type: "error",
      avatar: require("../../../assets/icons/nanny-image.svg"),
      unread: false,
    },
    {
      id: "4",
      sender: "Course Purchase",
      message:
        "You have successfully purchased the course Problem solving strategies. Start learning now",
      time: "1d ago",
      type: "success",
      avatar: require("../../../assets/icons/nanny-image.svg"),
      unread: false,
    },
  ];

  const filteredNotifications =
    activeTab === "unread"
      ? notifications.filter((n) => n.unread)
      : notifications;

  const NotificationItem = ({ item }) => (
    <View style={styles.notificationItem}>
      <Image source={item.avatar} style={styles.avatar} />
      <View style={styles.content}>
        <Text style={styles.message}>
          <Text style={styles.sender}>{item.sender} </Text>
          {item.message}
        </Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
      <View style={styles.statusContainer}>
        {item.type === "error" && (
          <View style={[styles.statusDot, { backgroundColor: colors.error }]} />
        )}
        {item.type === "success" && (
          <View style={[styles.statusDot, { backgroundColor: "#4CAF50" }]} />
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {/* Top Back Row */}
        <View style={styles.topRow}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Image
              source={require("../../../assets/icons/left-arrow.svg")}
              style={styles.backIcon}
              contentFit="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle1}>Notification</Text>
        </View>

        {/* Title Row */}
        <View style={styles.titleRow}>
          <Text style={styles.headerTitle}>Notification</Text>
          <TouchableOpacity>
            <Text style={styles.markReadText}>Mark all as read</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "unread" && styles.activeTab]}
            onPress={() => setActiveTab("unread")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "unread" && styles.activeTabText,
              ]}
            >
              Unread
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "all" && styles.activeTab]}
            onPress={() => setActiveTab("all")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "all" && styles.activeTabText,
              ]}
            >
              All
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredNotifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NotificationItem item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: colors.background,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  backButton: {
    width: 25,
    height: 40,
    justifyContent: "center",
  },
  backIcon: {
    width: 14,
    height: 14,
    tintColor: colors.description,
  },
  headerTitle1: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    color: colors.description,
    marginLeft: 5,
    fontWeight: "bold",
  },
  headerTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 26,
    color: colors.primary,
  },
  markReadText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.primary,
    fontWeight: "500",
  },
  tabsContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: "#F0F4F4",
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    fontWeight: "500",
  },
  activeTabText: {
    color: colors.white,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  notificationItem: {
    flexDirection: "row",
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  content: {
    flex: 1,
    marginLeft: 15,
  },
  message: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 20,
  },
  sender: {
    fontWeight: "700",
  },
  time: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    opacity: 0.5,
    marginTop: 5,
  },
  statusContainer: {
    justifyContent: "center",
    marginLeft: 10,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
