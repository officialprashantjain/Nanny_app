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
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function PaymentMethodsScreen() {
  const router = useRouter();
  const [isRemoveModalVisible, setIsRemoveModalVisible] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);

  const methods = [
    {
      id: "1",
      title: "Visa Card",
      subtitle: "ending ***9879",
      type: "visa",
    },
    {
      id: "2",
      title: "PayPal",
      subtitle: "muhammad.sh@example.com",
      type: "paypal",
    },
  ];

  const handleRemovePress = (method) => {
    setSelectedCard(method);
    setIsRemoveModalVisible(true);
  };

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
        <Text style={styles.headerTitle}>Payment Methods</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.mainTitle}>Payment</Text>

        <View style={styles.methodsList}>
          {methods.map((method) => (
            <View key={method.id} style={styles.methodCard}>
              <View style={styles.methodLeft}>
                <View style={styles.iconCircle}>
                  <Image
                    source={
                      method.type === "visa"
                        ? require("../../../assets/icons/credit-card.svg")
                        : require("../../../assets/icons/paypal.svg")
                    }
                    style={styles.cardIcon}
                    tintColor="#346960"
                  />
                </View>
                <View style={styles.methodInfo}>
                  <Text style={styles.methodTitle}>{method.title}</Text>
                  <Text style={styles.methodSubtitle}>
                    {method.type === "visa" ? (
                      <>
                        <Text style={styles.endingText}>ending </Text>
                        {method.subtitle}
                      </>
                    ) : (
                      method.subtitle
                    )}
                  </Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => handleRemovePress(method)}>
                <Image
                  source={require("../../../assets/icons/delete.svg")}
                  style={styles.deleteIcon}
                  tintColor="#346960"
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.addMethodBtn}
          onPress={() => router.push("/(main)/payment/add")}
        >
          <Image
            source={require("../../../assets/icons/credit-card.svg")}
            style={styles.addIcon}
            tintColor="#346960"
          />
          <Text style={styles.addMethodText}>Add New Method</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn} onPress={() => router.back()}>
          <Text style={styles.saveBtnText}>Save Changes</Text>
        </TouchableOpacity>
      </View>

      {selectedCard && isRemoveModalVisible && (
        <View style={styles.removeTooltip}>
          <TouchableOpacity
            style={styles.removeAction}
            onPress={() => setIsRemoveModalVisible(false)}
          >
            <Image
              source={require("../../../assets/icons/delete.svg")}
              style={styles.removeActionIcon}
              tintColor="#346960"
            />
            <Text style={styles.removeActionText}>Remove Account</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Remove Card Modal */}
      <Modal
        visible={isRemoveModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsRemoveModalVisible(false)}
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
            <Text style={styles.modalTitle}>Remove this Card?</Text>
            <Text style={styles.modalSubtitle}>
              Are you sure you want to remove this card?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setIsRemoveModalVisible(false)}
              >
                <Text style={styles.cancelBtnText}>No, Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => setIsRemoveModalVisible(false)}
              >
                <Text style={styles.deleteBtnText}>Yes, Remove</Text>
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
    marginBottom: 12,
  },
  methodsList: {
    gap: 12,
    marginBottom: 20,
  },
  methodCard: {
    width: "100%",
    padding: 12,
    backgroundColor: "white",
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEE7D4",
    shadowColor: "#344054",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  methodLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconCircle: {
    padding: 10,
    backgroundColor: "#FFE7E9",
    borderRadius: 100,
  },
  cardIcon: {
    width: 24,
    height: 24,
  },
  methodInfo: {
    gap: 4,
  },
  methodTitle: {
    fontFamily: "Inter",
    fontSize: 14,
    fontWeight: "500",
    color: "#0F172A",
  },
  methodSubtitle: {
    fontFamily: "Inter",
    fontSize: 12,
    fontWeight: "500",
    color: "#0F172A",
  },
  endingText: {
    color: "#666666",
    fontWeight: "400",
  },
  deleteIcon: {
    width: 16,
    height: 18,
  },
  addMethodBtn: {
    width: "100%",
    height: 40,
    backgroundColor: "#FFE7E9",
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  addIcon: {
    width: 20,
    height: 20,
  },
  addMethodText: {
    fontFamily: "Inter",
    fontSize: 14,
    fontWeight: "500",
    color: "#346960",
  },
  removeTooltip: {
    position: "absolute",
    right: 24,
    top: 390,
    padding: 12,
    backgroundColor: "white",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#666666",
    shadowColor: "#344054",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 5,
    zIndex: 10,
  },
  removeAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  removeActionIcon: {
    width: 20,
    height: 20,
  },
  removeActionText: {
    fontFamily: "Inter",
    fontSize: 12,
    fontWeight: "500",
    color: "#346960",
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
});
