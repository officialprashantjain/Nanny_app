import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Dimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

export default function SessionRequestScreen() {
  const insets = useSafeAreaInsets();
  const [isModalVisible, setIsModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Navigation - Back Button Only */}
      <View style={styles.topNav}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtnRow}
        >
          <Image
                        source={require("../../../assets/svgs/back-arrow.svg")}
                        style={styles.backIcon}
                        contentFit="contain"
                      />
          <Text style={styles.navTitle}>Start a Session</Text>
        </TouchableOpacity>
      </View>

      {/* Profile Header - Card */}
      <View style={styles.profileCard}>
        <View style={styles.tutorHeaderInfo}>
          <View style={styles.avatarMiniPlaceholder}>
            <Image
              source={require("../../../assets/svgs/expert.svg")}
              style={styles.avatarImage}
              contentFit="cover"
            />
          </View>
          <View>
            <Text style={styles.headerName}>Robert Fox</Text>
            <Text style={styles.headerStatus}>MATHS</Text>
          </View>
        </View>

        <View style={styles.onlineBox}>
          <View style={styles.onlineDotSimple} />
          <Text style={styles.onlineText}>Online</Text>
        </View>
      </View>

      {/* Body Content */}
      <View style={styles.content}>
        <Image
          source={require("../../../assets/svgs/illustration.svg")}
          style={styles.illustration}
          contentFit="contain"
        />
        <Text style={styles.title}>Start a Session</Text>
        <Text style={styles.description}>
          Robert Fox is ready now.{"\n"}
          Start your session now and get help for 1 hour.
        </Text>
      </View>

      {/* Footer Buttons */}
      <View
        style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 24) }]}
      >
        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => router.back()}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.startBtn}
          onPress={() => setIsModalVisible(true)}
        >
          <Text style={styles.startText}>Start Session</Text>
        </TouchableOpacity>
      </View>

      {/* Request Modal (Screen 4 State) */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.closeModalBtn}
              onPress={() => setIsModalVisible(false)}
            >
              <Ionicons name="close" size={24} color={Colors.black} />
            </TouchableOpacity>

            <Image
              source={require("../../../assets/svgs/illustration.svg")}
              style={styles.modalIllustration}
              contentFit="contain"
            />

            <Text style={styles.modalTitle}>Send a Request?</Text>
            <Text style={styles.modalDescription}>
              Send 1 hour video teaching session request to Robert Fox?
            </Text>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setIsModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>No, Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalSendBtn}
                onPress={() => {
                  setIsModalVisible(false);
                  router.push("/(main)/tutor/timer_screen");
                }}
              >
                <Text style={styles.modalSendText}>Send Now</Text>
              </TouchableOpacity>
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
  topNav: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtnRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  backIcon: {
    width: 20,
    height: 20,
  },
  navTitle: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: Fonts.regular,
    color: Colors.black,
    marginLeft: 8,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 16,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  tutorHeaderInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
  },
  avatarMiniPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#EFF1F1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    position: "relative",
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  onlineDot: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4CAF50",
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
  headerName: {
    fontSize: 16,
    fontWeight: "700",
    fontFamily: Fonts.regular,
    color: Colors.black,
  },
  headerStatus: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  onlineBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0FDF4", // very light green
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#DCFCE7",
  },
  onlineDotSimple: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#4CAF50",
    marginRight: 6,
  },
  onlineText: {
    fontSize: 12,
    color: "#4CAF50",
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  illustration: {
    width: width * 0.7,
    height: width * 0.7,
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    fontFamily: Fonts.regular,
    color: Colors.black,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    textAlign: "center",
    lineHeight: 22,
  },
  footer: {
    flexDirection: "row",
    padding: 24,
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    height: 54,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    justifyContent: "center",
    alignItems: "center",
  },
  cancelText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  startBtn: {
    flex: 1,
    height: 54,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  startText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    width: "100%",
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
  },
  closeModalBtn: {
    alignSelf: "flex-end",
  },
  modalIllustration: {
    width: "80%",
    height: 180,
    marginVertical: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.black,
    marginBottom: 8,
    fontFamily: Fonts.regular,
  },
  modalDescription: {
    fontSize: 14,
    color: Colors.neutral.medium,
    textAlign: "center",
    lineHeight: 20,
    fontFamily: Fonts.regular,
    marginBottom: 30,
  },
  modalFooter: {
    flexDirection: "row",
    width: "100%",
    gap: 12,
  },
  modalCancelBtn: {
    flex: 1,
    height: 48,
    borderRadius: 8,
    backgroundColor: "#F5F6F6",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCancelText: {
    color: Colors.neutral.medium,
    fontWeight: "700",
    fontFamily: Fonts.regular,
  },
  modalSendBtn: {
    flex: 1,
    height: 48,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  modalSendText: {
    color: Colors.white,
    fontWeight: "700",
    fontFamily: Fonts.regular,
  },
});
