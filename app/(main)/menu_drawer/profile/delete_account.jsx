import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {Image} from "expo-image";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";

const { width } = Dimensions.get("window");

const DeleteAccount = () => {
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const reasons = [
    "I don't want this app anymore",
    "Privacy concerns",
    "Found a better app",
    "Technical issues",
    "Other",
  ];

  const handleDeletePress = () => {
    setIsModalVisible(true);
  };

  const confirmDelete = () => {
    // Logic to delete account would go here
    setIsModalVisible(false);
    console.log("Account deleted");
    // Possibly navigate or logout
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Image
            source={require("../../../../assets/svgs/back-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Delete Account</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.titleText}>Delete Account</Text>
          <Text style={styles.subtitleText}>
            Please be informed of below information before deleting
          </Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoItem}>
              • Account deletion represents ...
            </Text>
            <Text style={styles.infoItem}>• You remove all your data</Text>
            <Text style={styles.infoItem}>
              • You can't log in to this account anymore
            </Text>
            <Text style={styles.infoItem}>
              • Any services that are active will be cancelled
            </Text>
          </View>

          <Text style={styles.label}>Delete reason</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowDropdown(!showDropdown)}
          >
            <Text
              style={[
                styles.dropdownText,
                !reason && { color: Colors.neutral.medium },
              ]}
            >
              {reason || "I don't want this app anymore"}
            </Text>
            <Ionicons
              name={showDropdown ? "chevron-up" : "chevron-down"}
              size={20}
              color={Colors.neutral.medium}
            />
          </TouchableOpacity>

          {showDropdown && (
            <View style={styles.dropdownList}>
              {reasons.map((r) => (
                <TouchableOpacity
                  key={r}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setReason(r);
                    setShowDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{r}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <Text style={styles.label}>Details</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Write in details"
            multiline
            numberOfLines={4}
            value={details}
            onChangeText={setDetails}
            textAlignVertical="top"
          />
        </View>
      </ScrollView>

      {/* Delete Button at bottom */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDeletePress}
        >
          <Text style={styles.deleteButtonText}>Delete Account</Text>
        </TouchableOpacity>
      </View>

      {/* Confirmation Modal */}
      <Modal visible={isModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity
              style={styles.closeModal}
              onPress={() => setIsModalVisible(false)}
            >
              <Ionicons name="close" size={24} color={Colors.neutral.medium} />
            </TouchableOpacity>

            <View style={styles.modalIconContainer}>
              <View style={styles.redCircle}>
                <Ionicons name="close" size={40} color={Colors.ui.red} />
              </View>
            </View>

            <Text style={styles.modalTitle}>Confirm Delete Account</Text>
            <Text style={styles.modalSubtext}>
              Your account and all its data will be deleted permanently
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setIsModalVisible(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={confirmDelete}
              >
                <Text style={styles.confirmText}>Confirm Deleting</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
   backIcon: {
    width: 20,
    height: 20,
  },
  headerTitle: {
    fontSize: 18,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    fontWeight: "700",
  },
  scrollContent: {
    paddingBottom: 100,
  },
  content: {
    padding: 20,
    backgroundColor: Colors.white,
    marginVertical: 10,
    flex: 1,
  },
  titleText: {
    fontSize: 20,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    marginBottom: 10,
  },
  subtitleText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    marginBottom: 20,
  },
  infoBox: {
    marginBottom: 25,
  },
  infoItem: {
    fontSize: 14,
    color: Colors.neutral.medium,
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    marginBottom: 10,
    marginTop: 10,
  },
  dropdown: {
    height: 50,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  dropdownText: {
    fontSize: 14,
    color: Colors.neutral.darker,
  },
  dropdownList: {
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 10,
    backgroundColor: Colors.white,
    marginBottom: 15,
    maxHeight: 200,
  },
  dropdownItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.light,
  },
  dropdownItemText: {
    fontSize: 14,
    color: Colors.neutral.darker,
  },
  textArea: {
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 10,
    padding: 15,
    height: 120,
    fontSize: 14,
    color: Colors.neutral.darker,
  },
  bottomContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.light,
  },
  deleteButton: {
    backgroundColor: Colors.black,
    height: 55,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontFamily: Fonts.regular,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContainer: {
    width: "100%",
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
  },
  closeModal: {
    position: "absolute",
    top: 15,
    right: 15,
  },
  modalIconContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  // redCircle: {
  //   width: 80,
  //   height: 80,
  //   borderRadius: 40,
  //   borderWidth: 2,
  //   borderColor: Colors.ui.red,
  //   justifyContent: "center",
  //   alignItems: "center",
  // },
  modalTitle: {
    fontSize: 18,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    textAlign: "center",
    marginBottom: 10,
  },
  modalSubtext: {
    fontSize: 14,
    color: Colors.neutral.medium,
    textAlign: "center",
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  modalButtons: {
    flexDirection: "row",
    width: "100%",
    gap: 15,
  },
  cancelButton: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    justifyContent: "center",
    alignItems: "center",
  },
  cancelText: {
    fontSize: 16,
    color: Colors.neutral.medium,
  },
  confirmButton: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    backgroundColor: Colors.black,
    justifyContent: "center",
    alignItems: "center",
  },
  confirmText: {
    fontSize: 16,
    color: Colors.white,
  },
});

export default DeleteAccount;
