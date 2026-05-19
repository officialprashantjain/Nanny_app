import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function DeleteAccountScreen() {
  const router = useRouter();
  const [isWarningVisible, setIsWarningVisible] = useState(false);
  const [reason, setReason] = useState("I no longer need this account");
  const [details, setDetails] = useState("");

  const bullets = [
    "Account deletion is permanent",
    "We remove all your data",
    "You can't log in to this account anymore",
    "Any services that are currently on progress will be suspended",
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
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
        <Text style={styles.headerTitle}>Delete Account</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.mainTitle}>Delete Account</Text>

        <View style={styles.warningBox}>
          <Text style={styles.warningHeading}>
            Please be informed about below information before deleting
          </Text>
          <View style={styles.bullets}>
            {bullets.map((bullet, index) => (
              <View key={index} style={styles.bulletRow}>
                <View style={styles.bulletDot} />
                <Text style={styles.bulletText}>{bullet}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Delete reason</Text>
            <TouchableOpacity style={styles.dropdown}>
              <Text style={styles.dropdownText}>{reason}</Text>
              <Image
                source={require("../../../assets/icons/left-arrow.svg")}
                style={[
                  styles.dropdownIcon,
                  { transform: [{ rotate: "-90deg" }] },
                ]}
                tintColor="#666666"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Details</Text>
            <View style={styles.detailsBox}>
              <TextInput
                style={styles.detailsInput}
                value={details}
                onChangeText={setDetails}
                placeholder="Write details here..."
                placeholderTextColor="#666666"
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={() => setIsWarningVisible(true)}
        >
          <Text style={styles.saveBtnText}>Delete Account</Text>
        </TouchableOpacity>
      </View>

      {/* Warning Overlay */}
      <Modal
        visible={isWarningVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsWarningVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalIconBox}>
              <Image
                source={require("../../../assets/icons/delete-account.svg")}
                style={styles.modalAlertIcon}
                tintColor="#EF4444"
              />
            </View>
            <Text style={styles.modalTitle}>Delete Account?</Text>
            <Text style={styles.modalSubtitle}>
              Are you absolutely sure you want to permanently delete your
              account?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setIsWarningVisible(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmDeleteBtn}
                onPress={() => {
                  setIsWarningVisible(false);
                  router.push("/(onboarding)/splash_screen");
                }}
              >
                <Text style={styles.confirmDeleteBtnText}>Yes, Delete</Text>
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
    backgroundColor: "#FFF6E6",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    padding: 5,
    marginRight: 10,
    justifyContent: "center",
  },
  backIcon: {
    width: 14,
    height: 14,
    tintColor: colors.description,
  },
  headerTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    color: colors.description,
    flex: 1,
    fontWeight: "bold",
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 120,
  },
  mainTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 25,
    color: "#346960",
    lineHeight: 26,
    marginBottom: 24,
  },
  warningBox: {
    width: "100%",
    padding: 24,
    backgroundColor: "white",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#EEE7D4",
    gap: 16,
    shadowColor: "#344054",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
    marginBottom: 24,
  },
  warningHeading: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
    lineHeight: 20,
  },
  bullets: {
    gap: 12,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  bulletDot: {
    width: 6,
    height: 6,
    backgroundColor: "#666666",
    borderRadius: 9999,
  },
  bulletText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#475569",
    lineHeight: 20,
  },
  form: {
    gap: 24,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
    lineHeight: 20,
  },
  dropdown: {
    width: "100%",
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "white",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#EEE7D4",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#344054",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  dropdownText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
  },
  dropdownIcon: {
    width: 15,
    height: 10,
  },
  detailsBox: {
    width: "100%",
    height: 120,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "white",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#EEE7D4",
    shadowColor: "#344054",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  detailsInput: {
    flex: 1,
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: colors.background,
  },
  saveBtn: {
    backgroundColor: colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 60,
  },
  saveBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 25,
    padding: 30,
    width: "100%",
    alignItems: "center",
  },
  modalIconBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FFEBEB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  modalAlertIcon: {
    width: 24,
    height: 24,
  },
  modalTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 24,
    color: "#0F172A",
    marginBottom: 10,
  },
  modalSubtitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#475569",
    textAlign: "center",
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
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginRight: 10,
  },
  cancelBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: "#0F172A",
    fontWeight: "bold",
  },
  confirmDeleteBtn: {
    flex: 1,
    backgroundColor: "#EF4444",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginLeft: 10,
  },
  confirmDeleteBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: "white",
    fontWeight: "bold",
  },
});
