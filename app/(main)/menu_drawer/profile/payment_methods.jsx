import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image } from "expo-image";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";

const { width } = Dimensions.get("window");

const PaymentMethods = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState(null);

  const paymentMethods = [
    { id: "1", type: "Visa Card", details: "**** 7865", icon: "card-outline" },
    {
      id: "2",
      type: "Paypal",
      details: "shishuh@gmail.com",
      icon: "logo-paypal",
    },
  ];

  const handleRemovePress = (method) => {
    setSelectedMethod(method);
    setIsModalVisible(true);
  };

  const confirmRemove = () => {
    setIsModalVisible(false);
    console.log("Removed:", selectedMethod);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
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
          <Text style={styles.headerTitle}>Payment Methods</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Payment</Text>

          {paymentMethods.map((method) => (
            <View key={method.id} style={styles.methodItem}>
              <View style={styles.methodLeft}>
                <View style={styles.iconCircle}>
                  <Ionicons
                    name={method.icon}
                    size={24}
                    color={Colors.primary}
                  />
                </View>
                <View>
                  <Text style={styles.methodType}>{method.type}</Text>
                  <Text style={styles.methodDetails}>{method.details}</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => handleRemovePress(method)}>
                <Ionicons
                  name="trash-outline"
                  size={20}
                  color={Colors.ui.red}
                />
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity
            style={styles.addCardButton}
            onPress={() => router.push("/(main)/menu_drawer/profile/add_card")}
          >
            <View style={styles.addCardLeft}>
              <View style={styles.plusCircle}>
                <Ionicons name="add" size={20} color={Colors.primary} />
              </View>
              <Text style={styles.addCardText}>Add New Card</Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={Colors.neutral.medium}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.removeAccountButton}>
            <Text style={styles.removeAccountText}>Remove account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Remove Confirmation Modal */}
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

            <Text style={styles.modalTitle}>Remove this Card?</Text>
            <Text style={styles.modalSubtext}>
              Are you sure you want to remove this record?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setIsModalVisible(false)}
              >
                <Text style={styles.cancelText}>No, Keep it</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={confirmRemove}
              >
                <Text style={styles.confirmText}>Yes, Remove</Text>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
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
  scrollContent: {
    paddingBottom: 40,
  },
  content: {
    padding: 20,
    backgroundColor: Colors.white,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    marginBottom: 20,
  },
  methodItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  methodLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F0F9F7",
    justifyContent: "center",
    alignItems: "center",
  },
  methodType: {
    fontSize: 15,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
  },
  methodDetails: {
    fontSize: 13,
    color: Colors.neutral.medium,
  },
  addCardButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    marginTop: 10,
  },
  addCardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  plusCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  addCardText: {
    fontSize: 15,
    fontFamily: Fonts.regular,
    color: Colors.primary,
  },
  removeAccountButton: {
    marginTop: 30,
    alignItems: "center",
  },
  removeAccountText: {
    fontSize: 14,
    color: Colors.ui.red,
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
  redCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: Colors.ui.red,
    justifyContent: "center",
    alignItems: "center",
  },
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
    backgroundColor: Colors.ui.red,
    justifyContent: "center",
    alignItems: "center",
  },
  confirmText: {
    fontSize: 16,
    color: Colors.white,
  },
});

export default PaymentMethods;
