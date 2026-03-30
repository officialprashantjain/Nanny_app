import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image as RNImage,
} from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import AuthService from "../../../src/services/authServices";
import { removeToken } from "../../../src/utils/storage";

const { width, height } = Dimensions.get("window");

const MENU_ITEMS = [
  {
    id: "messages",
    label: "Messages",
    icon: "chatbubble-outline",
    route: "/(main)/tutor/contact_list",
  },
  {
    id: "bookings",
    label: "Bookings",
    icon: "calendar-outline",
    route: "/(main)/menu_drawer/booking",
  },
  {
    id: "courses",
    label: "My Courses",
    icon: "book-outline",
    route: "/(main)/course/my_courses",
  },
  {
    id: "rating",
    label: "Rating & Reviews",
    icon: "star-outline",
    route: "/(main)/menu_drawer/rating_review",
  },
  {
    id: "profile",
    label: "Profile",
    icon: "person-outline",
    route: "/(main)/menu_drawer/profile",
  },
];

export default function DrawerContent({ onClose }) {
  const [profile, setProfile] = React.useState(null);

  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await AuthService.getCustomerProfile();
        if (res?.data?.data?.customer) {
          setProfile(res.data.data.customer);
        }
      } catch (error) {
        console.error("Failed to fetch profile in Drawer", error);
      }
    };
    fetchProfile();
  }, []);

  const handleNavigation = (route) => {
    onClose();
    router.push(route);
  };

  return (
    <View style={styles.container}>
      {/* Profile Section */}
      <View style={styles.profileSection}>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Ionicons name="close" size={24} color={Colors.black} />
        </TouchableOpacity>
        <Image
          source={profile?.profilePic ? { uri: profile.profilePic } : require("../../../assets/svgs/expert.svg")}
          style={styles.profileImage}
          contentFit="cover"
        />
        <Text style={styles.profileName}>{profile?.name || "Customer"}</Text>
        <Text style={styles.profilePhone}>{profile?.phoneNumber || "No specific phone configured"}</Text>
        <View style={styles.ratingRow}>
          {[1, 2, 3, 4, 5].map((s) => (
            <Ionicons key={s} name="star" size={14} color="#F59E0B" />
          ))}
          <Text style={styles.ratingText}>5.0</Text>
        </View>
      </View>

      {/* Menu Section */}
      <View style={styles.menuSection}>
        {MENU_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            onPress={() => handleNavigation(item.route)}
          >
            <Ionicons name={item.icon} size={22} color={Colors.white} />
            <Text style={styles.menuLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.menuItem, styles.logoutItem]}
          onPress={async () => {
            onClose();
            await removeToken();
            router.replace("/(onboarding)/welcome");
          }}
        >
          <Ionicons name="log-out-outline" size={22} color={Colors.white} />
          <Text style={styles.menuLabel}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: width * 0.75,
    height: height,
    backgroundColor: "#0e1930ff", // Extend dark blue to the very bottom
  },
  profileSection: {
    padding: 20,
    paddingTop: 50,
    alignItems: "flex-start",
    backgroundColor: Colors.white,
  },
  closeButton: {
    position: "absolute",
    top: 50,
    right: 15,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 10,
  },
  profileName: {
    fontSize: 18,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    marginBottom: 2,
  },
  profilePhone: {
    fontSize: 14,
    color: Colors.neutral.medium,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  ratingText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    marginLeft: 4,
  },
  menuSection: {
    flex: 1,
    backgroundColor: "#0e1930ff", // Very dark blue for drawer
    paddingTop: 20,
    paddingHorizontal: 15,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    gap: 15,
  },
  menuLabel: {
    fontSize: 16,
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
  logoutItem: {
    marginTop: 20,
    borderTopWidth: 0.5,
    borderTopColor: "rgba(255,255,255,0.1)",
    paddingTop: 20,
  },
});
