import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image as RNImage,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import AuthService from "../../../src/services/authServices";
import { removeToken } from "../../../src/utils/storage";

const { width } = Dimensions.get("window");

const PROFILE_OPTIONS = [
  {
    id: "support1",
    label: "Support",
    source: require("../../../assets/svgs/support.svg"),
  },
  {
    id: "personal",
    label: "Personal Information",
    source: require("../../../assets/svgs/personal_info.svg"),
  },
  {
    id: "payment",
    label: "Payment",
    source: require("../../../assets/svgs/payment.svg"),
  },
  {
    id: "Subscription",
    label: "Manage Subscription",
    source: require("../../../assets/svgs/support.svg"),
  },
  {
    id: "terms",
    label: "Terms & Conditions",
    source: require("../../../assets/svgs/terms_conditions.svg"),
  },
  {
    id: "privacy",
    label: "Privacy Policy",
    source: require("../../../assets/svgs/terms_conditions.svg"),
  }, // fallback for privacy
  {
    id: "delete",
    label: "Delete Account",
    source: require("../../../assets/svgs/delete_account.svg"),
    color: "#EF4444",
  },
  {
    id: "logout",
    label: "Logout",
    source: require("../../../assets/svgs/logout.svg"),
  },
];

function ProfileScreen() {
  const [profile, setProfile] = React.useState(null);
  const [profilePic, setProfilePic] = React.useState(null);

  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await AuthService.getCustomerProfile();
        if (res?.data?.customer) {
          setProfile(res.data.customer);
          setProfilePic(res.data.customer.profilePic);
        }
      } catch (error) {
        console.error("Failed to fetch profile", error);
      }
    };
    fetchProfile();
  }, []);

  const handleImagePick = async (mode) => {
    try {
      let result;
      if (mode === "camera") {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== "granted") {
          Alert.alert(
            "Permission Denied",
            "Sorry, we need camera permissions to make this work!",
          );
          return;
        }
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ["images"],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      } else {
        const { status } =
          await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== "granted") {
          Alert.alert(
            "Permission Denied",
            "Sorry, we need camera roll permissions to make this work!",
          );
          return;
        }
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ["images"],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      }

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setProfilePic(result.assets[0].uri);
      }
    } catch (error) {
      console.log("Error picking image:", error);
    }
  };

  const showImagePickerOptions = () => {
    Alert.alert(
      "Change Profile Picture",
      "Choose to take a new photo or select one from your gallery.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Take Photo", onPress: () => handleImagePick("camera") },
        {
          text: "Choose from Gallery",
          onPress: () => handleImagePick("gallery"),
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      {/* Header with Gradient */}
      <LinearGradient
        colors={["#7DABA0", "#3E8E7E"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <SafeAreaView edges={["top"]}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Image
              source={require("../../../assets/svgs/white-back-button.svg")}
              style={styles.backIcon}
              contentFit="contain"
            />
            <Text style={styles.headerTitle}>Profile</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Main Profile Container */}
        <View style={styles.mainCard}>
          {/* Profile Header */}
          <View style={styles.profileHeaderSection}>
            <View style={styles.profileInfoMain}>
              <Image
                source={
                  profilePic
                    ? { uri: profilePic }
                    : require("../../../assets/svgs/expert.svg")
                }
                style={styles.profileImage}
                contentFit="cover"
              />
              <View style={styles.profileDetailsColumn}>
                <Text style={styles.profileName}>
                  {profile?.fullName || "Customer"}
                </Text>
                <Text style={styles.profilePhone}>
                  {profile?.phoneNumber || "No specific phone configured"}
                </Text>
                <View style={styles.ratingRow}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Ionicons key={s} name="star" size={14} color="#F59E0B" />
                  ))}
                  <Text style={styles.ratingText}>5.0</Text>
                </View>
              </View>
            </View>
            <TouchableOpacity
              style={styles.changePhotoButton}
              onPress={showImagePickerOptions}
            >
              <Text style={styles.changePhotoText}>Change Photo</Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Options List */}
          <View style={styles.optionsList}>
            {PROFILE_OPTIONS.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                onPress={() => {
                  if (item.id === "personal") {
                    router.push("/(main)/menu_drawer/profile/personal_info");
                  } else if (item.id === "payment") {
                    router.push("/(main)/menu_drawer/profile/payment_methods");
                  } else if (item.id === "support1" || item.id === "support2") {
                    router.push("/(main)/menu_drawer/profile/support_tickets");
                  } else if (item.id === "terms") {
                    router.push("/(main)/menu_drawer/profile/terms_condition");
                  } else if (item.id === "privacy") {
                    router.push("/(main)/menu_drawer/profile/privacy_policy");
                  } else if (item.id === "Subscription") {
                    router.push("/(main)/menu_drawer/profile/subscription");
                  } else if (item.id === "delete") {
                    router.push("/(main)/menu_drawer/profile/delete_account");
                  } else if (item.id === "logout") {
                    Alert.alert("Logout", "Are you sure you want to logout?", [
                      { text: "Cancel", style: "cancel" },
                      {
                        text: "Logout",
                        onPress: async () => {
                          console.log("Logging out & purging tokens...");
                          await removeToken();
                          router.replace("/(onboarding)/welcome");
                        },
                      },
                    ]);
                  }
                }}
                style={[
                  styles.optionItem,
                  index === PROFILE_OPTIONS.length - 1
                    ? styles.lastOptionItem
                    : null,
                ]}
              >
                <View style={styles.optionLeft}>
                  <Image
                    source={item.source}
                    style={styles.optionIcon}
                    contentFit="contain"
                  />
                  <Text
                    style={[
                      styles.optionLabel,
                      item.color ? { color: item.color } : null,
                    ]}
                  >
                    {item.label}
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={Colors.neutral.light}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    paddingBottom: 180, // Explicitly large padding to increase the visual height
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    gap: 10,
  },
  backIcon: {
    width: 16,
    height: 16,
  },
  headerTitle: {
    fontSize: 18,
    color: Colors.white,
    fontFamily: Fonts.regular,
    fontWeight: "700",
  },
  scrollView: {
    marginTop: -120, // Move overlap to ScrollView so it renders entirely on top
    zIndex: 10,
    elevation: 4,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  mainCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    paddingVertical: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  profileHeaderSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  profileInfoMain: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 10,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  profileDetailsColumn: {
    alignItems: "flex-start",
  },
  profileName: {
    fontSize: 18,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
  },
  profilePhone: {
    fontSize: 14,
    color: Colors.neutral.medium,
    marginVertical: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  ratingText: {
    fontSize: 13,
    color: Colors.neutral.medium,
    marginLeft: 4,
  },
  changePhotoButton: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  changePhotoText: {
    fontSize: 12,
    color: Colors.neutral.medium,
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginHorizontal: 20,
    marginBottom: 5,
  },
  optionsList: {
    paddingHorizontal: 20,
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  lastOptionItem: {
    borderBottomWidth: 0,
  },
  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  optionIcon: {
    width: 24,
    height: 24,
  },
  optionLabel: {
    fontSize: 16,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
});

export default ProfileScreen;
