import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {Image} from "expo-image";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";

const NOTIFICATIONS = [
  {
    id: "1",
    type: "session",
    title: "Robert Fox is coming to your selected place for the session",
    time: "1h ago",
    icon: "notifications-outline",
    iconBg: "#E8F4F1",
    iconColor: "#7DABA0",
    isUnread: true,
  },
  {
    id: "2",
    type: "reminder",
    title: "Your live session with Robert Fox starts in 30 minutes. Get ready!",
    time: "Monday, 12:18 pm",
    icon: "time-outline",
    iconBg: "#F3F4F6",
    iconColor: "#6B7280",
    isUnread: true,
  },
  {
    id: "3",
    type: "cancel",
    title:
      "Your session with Robert Fox on 01 Jul, 12:00-1:00 has been cancelled",
    time: "1d ago",
    icon: "close-circle",
    iconBg: "#FEE2E2",
    iconColor: "#EF4444",
    isUnread: false,
  },
  {
    id: "4",
    type: "purchase",
    title:
      "You have successfully purchased the course First aid solving allergies. Start learning now",
    time: "4d ago",
    icon: "checkmark-circle",
    iconBg: "#ECFDF5",
    iconColor: "#10B981",
    isUnread: false,
  },
];

function NotificationScreen() {
  const [activeTab, setActiveTab] = useState("Unread");

  const filteredNotifications = NOTIFICATIONS.filter((n) => {
    if (activeTab === "Unread") return n.isUnread;
    return true;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Image
                      source={require("../../../assets/svgs/back-arrow.svg")}
                      style={styles.backIcon}
                      contentFit="contain"
                    />
          <Text style={styles.headerTitle}>Notifications</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.markReadText}>Mark all as read</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        {["Unread", "All"].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tab,
              activeTab === tab ? styles.activeTab : styles.inactiveTab,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab
                  ? styles.activeTabText
                  : styles.inactiveTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {filteredNotifications.map((item) => (
          <View key={item.id} style={styles.notificationItem}>
            <View
              style={[styles.iconContainer, { backgroundColor: item.iconBg }]}
            >
              <Ionicons name={item.icon} size={20} color={item.iconColor} />
            </View>
            <View style={styles.textContent}>
              <Text style={styles.notiTitle}>{item.title}</Text>
              <Text style={styles.notiTime}>{item.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
   backIcon: {
    width: 20,
    height: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    fontWeight: "700",
  },
  markReadText: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 20,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: Colors.primary,
  },
  inactiveTab: {
    backgroundColor: "#F3F4F6",
  },
  tabText: {
    fontSize: 14,
    fontFamily: Fonts.regular,
  },
  activeTabText: {
    color: Colors.white,
  },
  inactiveTabText: {
    color: Colors.neutral.medium,
  },
  notificationItem: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    gap: 15,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  textContent: {
    flex: 1,
  },
  notiTitle: {
    fontSize: 14,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginBottom: 4,
  },
  notiTime: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
});

export default NotificationScreen;
