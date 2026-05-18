import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function ProfileScreen() {
  const router = useRouter();
  const [isLogoutModalVisible, setIsLogoutModalVisible] = useState(false);

  const menuOptions = [
    {
      label: "Support",
      icon: require("../../../assets/icons/support.svg"),
      route: "/(main)/support",
    },
    {
      label: "Personal Information",
      icon: require("../../../assets/icons/personal-information.svg"),
      route: "/(main)/personal-info",
    },
    {
      label: "Payment",
      icon: require("../../../assets/icons/payment.svg"),
      route: "/(main)/payment",
    },
    {
      label: "Booking History",
      icon: require("../../../assets/icons/booking-history.svg"),
      route: "/(main)/booking-history",
    },
    {
      label: "Terms & Conditions",
      icon: require("../../../assets/icons/terms-condition.svg"),
      route: "/(main)/terms",
    },
    {
      label: "Privacy Policy",
      icon: require("../../../assets/icons/lock.svg"),
      route: "/(main)/privacy",
    },
    {
      label: "Login & Security",
      icon: require("../../../assets/icons/lock.svg"),
      route: "/(main)/login-security",
    },
    {
      label: "Delete Account",
      icon: require("../../../assets/icons/delete-account.svg"),
      route: "/(main)/delete-account",
      isDanger: true,
    },
    {
      label: "Logout",
      icon: require("../../../assets/icons/logout.svg"),
      route: "/(auth)/login",
    },
  ];

  return (
    <View style={styles.container}>
      {/* Gradient Header */}
      <LinearGradient
        colors={["#19A3F0", "#06B6D4"]}
        locations={[0, 0.72]}
        style={styles.header}
      />

      <SafeAreaView edges={["top"]} style={styles.headerContentWrapper}>
        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Image
              source={require("../../../assets/icons/backbutton-white.svg")}
              style={styles.backIcon}
              contentFit="contain"
              tintColor={colors.white}
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.userCard}>
          <View style={styles.avatarRow}>
            <Image
              source={require("../../../assets/icons/nanny-image.svg")}
              style={styles.profilePic}
            />

            <TouchableOpacity style={styles.changePhotoButton}>
              <Text style={styles.changePhotoText}>Change Photo</Text>
            </TouchableOpacity>
          </View>

          {/* User Info BELOW avatar */}
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Parth Sharma</Text>
            <Text style={styles.userPhone}>8801777355216</Text>

            <View style={styles.ratingContainer}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Image
                  key={i}
                  source={require("../../../assets/icons/review-star.svg")}
                  style={[styles.starIcon, i > 4 && { opacity: 0.3 }]}
                />
              ))}
              <Text style={styles.ratingText}>4.5</Text>
            </View>
          </View>
        </View>

        {/* Menu Options */}
        <View style={styles.optionsContainer}>
          {menuOptions.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.optionItem}
              onPress={() => {
                if (option.label === "Logout") {
                  setIsLogoutModalVisible(true);
                } else {
                  router.push(option.route);
                }
              }}
            >
              <View style={styles.optionLeft}>
                <View
                  style={[
                    styles.iconCircle,
                    option.isDanger && { backgroundColor: "#FFEBEB" },
                  ]}
                >
                  <Image
                    source={option.icon}
                    style={styles.optionIcon}
                    contentFit="contain"
                  />
                </View>

                <Text
                  style={[
                    styles.optionLabel,
                    option.isDanger && { color: colors.error },
                  ]}
                >
                  {option.label}
                </Text>
              </View>

              <Image
                source={require("../../../assets/icons/right arrow.svg")}
                style={styles.arrowIcon}
                contentFit="contain"
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Logout Overlay */}
      <Modal
        visible={isLogoutModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsLogoutModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Image
              source={require("../../../assets/icons/logout.svg")}
              style={styles.modalIcon}
              contentFit="contain"
            />
            <Text style={styles.modalTitle}>Log Out</Text>
            <Text style={styles.modalSubtitle}>
              Are you sure you want to log out from this account?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setIsLogoutModalVisible(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.logoutBtn}
                onPress={() => {
                  setIsLogoutModalVisible(false);
                  router.push("/(onboarding)/splash_screen");
                }}
              >
                <Text style={styles.logoutBtnText}>Yes, Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 220,
  },

  headerContentWrapper: {
    paddingHorizontal: 20,
  },

  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 10,
  },

  backButton: {
    width: 30,
    height: 40,
    justifyContent: "center",
  },

  backIcon: {
    width: 14,
    height: 14,
  },

  headerTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    color: colors.white,
    marginLeft: 5,
    fontWeight: "bold",
  },

  scrollContent: {
    paddingTop: 40,
    paddingBottom: 40,
  },

  userCard: {
    backgroundColor: colors.white,
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },

  avatarRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  profilePic: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },

  changePhotoButton: {
    backgroundColor: colors.background,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.primary,
    marginLeft: 10,
  },

  changePhotoText: {
    fontFamily: fonts.rubik,
    fontSize: 10,
    color: colors.primary,
  },

  userInfo: {
    marginTop: 12,
  },

  userName: {
    fontFamily: fonts.chocoShake,
    fontSize: 22,
    color: colors.primary,
  },

  userPhone: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    opacity: 0.7,
    marginVertical: 4,
  },

  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  starIcon: {
    width: 14,
    height: 14,
    marginRight: 4,
  },

  ratingText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    marginLeft: 5,
  },

  optionsContainer: {
    marginTop: 30,
    paddingHorizontal: 20,
  },

  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 15,
    marginBottom: 8,
  },

  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F0F4F4",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  optionIcon: {
    width: 20,
    height: 20,
  },

  optionLabel: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
  },

  arrowIcon: {
    width: 14,
    height: 14,
    opacity: 0.5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 25,
    padding: 30,
    width: "100%",
    alignItems: "center",
  },
  modalIcon: {
    width: 60,
    height: 60,
    marginBottom: 20,
  },
  modalTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 24,
    color: colors.description,
    marginBottom: 10,
  },
  modalSubtitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    textAlign: "center",
    opacity: 0.7,
    marginBottom: 30,
    lineHeight: 22,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: "#F0F4F4",
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginRight: 10,
  },
  cancelBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.description,
    fontWeight: "bold",
  },
  logoutBtn: {
    flex: 1,
    backgroundColor: "#EF4444",
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginLeft: 10,
  },
  logoutBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
});
