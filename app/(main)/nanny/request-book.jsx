import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Platform,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter, useLocalSearchParams } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

const { width } = Dimensions.get("window");

export default function RequestBookScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const nannyName = params.nannyName || "Bessie Cooper";
  const selectedDate = params.selectedDate || "22 Sep.";
  const selectedSlot = params.selectedSlot || "17:30 - 19:30";

  // State selections
  const [babyJackSelected, setBabyJackSelected] = useState(true);
  const [babyPollySelected, setBabyPollySelected] = useState(true);
  const [notesText, setNotesText] = useState("");
  const [contactNumber, setContactNumber] = useState("+123456789");
  const [saveNumberFuture, setSaveNumberFuture] = useState(true);
  const [selectedPayment, setSelectedPayment] = useState("card"); // 'apple', 'google', 'card'

  // Payment Confirmation modal
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleBookMeSubmit = () => {
    setShowSuccessModal(true);
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    // Navigate straight to nanny bookings tab or bookings drawer index
    router.replace("/(main)/booking/nannies");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtnWrapper}
        >
          <Image
            source={require("../../../assets/icons/left-arrow.svg")}
            style={styles.headerBackIcon}
            tintColor="#0F172A"
            contentFit="contain"
          />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>

      {/* Main Form content Scroll */}
      <ScrollView
        contentContainerStyle={styles.formContentScroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Services Select Box */}
        <View style={styles.formSection}>
          <Text style={styles.sectionLabel}>Services</Text>
          <View style={styles.outlinedCardContainer}>
            <View style={styles.cardContentRow}>
              {/* Radio Bullet active */}
              <View style={styles.activeRadioCircle}>
                <View style={styles.activeRadioBullet} />
              </View>
              <View style={styles.serviceTextColumn}>
                <Text style={styles.serviceTitle}>Babysitting</Text>
                <Text style={styles.serviceSubtitle}>At your home</Text>
              </View>
            </View>
            <Image
              source={require("../../../assets/icons/arrow-black.svg")}
              style={styles.dropArrowIcon}
              tintColor="#0F172A"
            />
          </View>
        </View>

        {/* Date and Time Box */}
        <View style={styles.formSection}>
          <Text style={styles.sectionLabel}>Date and Time</Text>
          <View
            style={[styles.outlinedCardContainer, { borderColor: "#666666" }]}
          >
            <View style={styles.cardContentRow}>
              <View style={styles.calendarIconCircle}>
                <Image
                  source={require("../../../assets/icons/calender.svg")}
                  style={styles.tinyCardCalendarIcon}
                  tintColor="#FF7E8C"
                />
              </View>
              <Text style={styles.dateTimeValueText}>
                {selectedDate} {selectedSlot}
              </Text>
            </View>
            <Image
              source={require("../../../assets/icons/arrow-black.svg")}
              style={[styles.dropArrowIcon]}
              tintColor="#1E1E1E"
            />
          </View>
        </View>

        {/* Babies Checklist */}
        <View style={styles.formSection}>
          <Text style={styles.sectionLabel}>Babies</Text>

          {/* Baby 1: Jack */}
          <TouchableOpacity
            style={styles.babyItemRow}
            onPress={() => setBabyJackSelected(!babyJackSelected)}
          >
            <View style={styles.babyLeftColumn}>
              <Image
                source={require("../../../assets/icons/jack.svg")}
                style={styles.babyAvatarImg}
              />
              <View style={styles.babyMetaColumn}>
                <Text style={styles.babyName}>Polla</Text>
                <Text style={styles.babyAge}>8 month</Text>
              </View>
            </View>
            <View
              style={[
                styles.checkboxSquare,
                babyJackSelected && styles.checkboxSquareActive,
              ]}
            >
              {babyJackSelected && <Text style={styles.checkMarkWhite}>✓</Text>}
            </View>
          </TouchableOpacity>

          {/* Baby 2: Polly */}
          <TouchableOpacity
            style={styles.babyItemRow}
            onPress={() => setBabyPollySelected(!babyPollySelected)}
          >
            <View style={styles.babyLeftColumn}>
              <Image
                source={require("../../../assets/icons/polly.svg")}
                style={styles.babyAvatarImg}
              />
              <View style={styles.babyMetaColumn}>
                <Text style={styles.babyName}>Polly</Text>
                <Text style={styles.babyAge}>8 month</Text>
              </View>
            </View>
            <View
              style={[
                styles.checkboxSquare,
                babyPollySelected && styles.checkboxSquareActive,
              ]}
            >
              {babyPollySelected && (
                <Text style={styles.checkMarkWhite}>✓</Text>
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* Add details for babysitters (feeding notes, toys, etc.) */}
        <View style={styles.formSection}>
          <Text style={styles.sectionLabel}>Add details for babysitters</Text>
          <View style={styles.textareaContainer}>
            <TextInput
              style={styles.detailsFieldInput}
              multiline={true}
              numberOfLines={3}
              placeholder="Feeding notes, favorite toys. Please be as detailed as possible."
              placeholderTextColor="#666666"
              value={notesText}
              onChangeText={setNotesText}
            />
          </View>
        </View>

        {/* Contact Number */}
        <View style={styles.formSection}>
          <Text style={styles.sectionLabel}>Contact Number</Text>
          <View style={styles.outlinedNumberInputBox}>
            <TextInput
              style={styles.numberInput}
              keyboardType="phone-pad"
              value={contactNumber}
              onChangeText={setContactNumber}
            />
          </View>

          <TouchableOpacity
            style={styles.saveNumberRow}
            onPress={() => setSaveNumberFuture(!saveNumberFuture)}
          >
            <View
              style={[
                styles.checkboxSquare,
                saveNumberFuture && styles.checkboxSquareActive,
              ]}
            >
              {saveNumberFuture && <Text style={styles.checkMarkWhite}>✓</Text>}
            </View>
            <Text style={styles.saveNumberLabelText}>
              Save phone number for future bookings
            </Text>
          </TouchableOpacity>
        </View>

        {/* Total Estimate Breakdown */}
        <View style={styles.formSection}>
          <Text style={styles.sectionLabel}>Total estimate</Text>
          <View style={styles.estimateBreakdownCard}>
            <View style={styles.estimateRow}>
              <Text style={styles.estimateLabel}>
                Babysitting general rate* 2 hours
              </Text>
              <Text style={styles.estimateVal}>$100</Text>
            </View>
            <View style={styles.estimateRow}>
              <Text style={styles.estimateLabel}>Holidays rate *2 hours</Text>
              <Text style={styles.estimateVal}>$20</Text>
            </View>
            <View style={styles.separatorThin} />
            <View style={[styles.estimateRow, { marginBottom: 0 }]}>
              <Text style={styles.estimateTotalLabel}>Total</Text>
              <Text style={styles.estimateTotalVal}>$120</Text>
            </View>
          </View>
        </View>

        {/* Pay With selections */}
        <View style={[styles.formSection, { marginBottom: 20 }]}>
          <Text style={styles.sectionLabel}>Pay with</Text>

          {/* Apple Pay Selection */}
          <TouchableOpacity
            style={styles.paymentMethodRow}
            onPress={() => setSelectedPayment("apple")}
          >
            <View style={styles.paymentLeft}>
              <View style={styles.paymentIconPlaceholderBox}>
                <Image
                  source={require("../../../assets/icons/applepay.svg")}
                  style={styles.paymentBrandIcon}
                />
              </View>
              <Text style={styles.paymentBrandLabel}>Apple pay</Text>
            </View>
            <View
              style={[
                styles.paymentRadioCircle,
                selectedPayment === "apple" && styles.paymentRadioCircleActive,
              ]}
            >
              {selectedPayment === "apple" && (
                <View style={styles.paymentRadioBullet} />
              )}
            </View>
          </TouchableOpacity>

          {/* Google Pay Selection */}
          <TouchableOpacity
            style={styles.paymentMethodRow}
            onPress={() => setSelectedPayment("google")}
          >
            <View style={styles.paymentLeft}>
              <View style={styles.paymentIconPlaceholderBox}>
                <Image
                  source={require("../../../assets/icons/gpay.svg")}
                  style={styles.paymentBrandIcon}
                />
              </View>
              <Text style={styles.paymentBrandLabel}>google pay</Text>
            </View>
            <View
              style={[
                styles.paymentRadioCircle,
                selectedPayment === "google" && styles.paymentRadioCircleActive,
              ]}
            >
              {selectedPayment === "google" && (
                <View style={styles.paymentRadioBullet} />
              )}
            </View>
          </TouchableOpacity>

          {/* Card Selection ****1222 */}
          <TouchableOpacity
            style={styles.paymentMethodRow}
            onPress={() => setSelectedPayment("card")}
          >
            <View style={styles.paymentLeft}>
              <View style={styles.paymentIconPlaceholderBox}>
                <Image
                  source={require("../../../assets/icons/visa.svg")}
                  style={styles.paymentBrandIcon}
                />
              </View>
              <Text style={styles.paymentCardMaskText}>****1222</Text>
            </View>
            <View
              style={[
                styles.paymentRadioCircle,
                selectedPayment === "card" && styles.paymentRadioCircleActive,
              ]}
            >
              {selectedPayment === "card" && (
                <View style={styles.paymentRadioBullet} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.addNewCardBtn}>
            <Image
              source={require("../../../assets/icons/Card.svg")} // Using visa as a fallback or if Card.svg exists
              style={styles.cardAddIcon}
            />
            <Text style={styles.addNewCardBtnText}>Add new card</Text>
          </TouchableOpacity>
        </View>

        {/* Cancellation Policy Box */}
        <View style={styles.policySection}>
          <Text style={styles.policyHeaderTitle}>Cancellation Policy</Text>
          <Text style={styles.policyBulletPoint}>
            · Free cancellation before 19 September.
          </Text>
          <Text style={styles.policyParagraph}>
            Your booking won’t be confirmed until the babysitter approves it. If
            you do not get confirmation within 24 hours, you won't be charged.
          </Text>
        </View>
      </ScrollView>

      {/* Sticky Book Me Footer Button */}
      <View style={styles.footerDock}>
        <TouchableOpacity
          style={styles.bookMeActionBtn}
          onPress={handleBookMeSubmit}
        >
          <Text style={styles.bookMeActionBtnText}>Book Me</Text>
        </TouchableOpacity>
      </View>

      {/* ----------------- PAYMENT SUCCESSFUL MODAL POPUP (STEP 3) ----------------- */}
      <Modal visible={showSuccessModal} transparent={true} animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.successBox}>
            <View style={styles.greenCheckCircleBadge}>
              <Text style={styles.successCheckSymbol}>✓</Text>
            </View>

            <Text style={styles.successTitleText}>payment successful</Text>
            <Text style={styles.successSubtextParagraph}>
              we will notify you , when your booking will be confirmed by the
              babysitter
            </Text>

            <TouchableOpacity
              style={styles.successDismissBtn}
              onPress={handleSuccessClose}
            >
              <Text style={styles.successDismissBtnText}>Continue</Text>
            </TouchableOpacity>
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
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  backBtnWrapper: {
    flexDirection: "row",
    alignItems: "center",
    padding: 6,
    marginRight: 12,
    gap: 8,
  },
  headerBackIcon: {
    width: 14,
    height: 14,
  },
  backText: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    color: "#0F172A",
    fontWeight: "bold",
  },
  formContentScroll: {
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 150,
  },
  formSection: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#000000",
    fontWeight: "400",
    marginBottom: 12,
  },
  outlinedCardContainer: {
    height: 70,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#346960",
    backgroundColor: colors.background,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  cardContentRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  activeRadioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#346960",
    justifyContent: "center",
    alignItems: "center",
  },
  activeRadioBullet: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#346960",
  },
  serviceTextColumn: {
    justifyContent: "center",
  },
  serviceTitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "500",
    color: "#0F172A",
  },
  serviceSubtitle: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#346960",
    marginTop: 2,
  },
  dropArrowIcon: {
    width: 12,
    height: 12,
  },
  calendarIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(240, 114, 124, 0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  tinyCardCalendarIcon: {
    width: 14,
    height: 14,
  },
  dateTimeValueText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
  },
  babyItemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#666666",
  },
  babyLeftColumn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  babyAvatarImg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#EEEEEE",
  },
  babyMetaColumn: {
    justifyContent: "center",
  },
  babyName: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "500",
    color: "#000000",
  },
  babyAge: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
    marginTop: 2,
  },
  checkboxSquare: {
    width: 26,
    height: 26,
    borderRadius: 5,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#666666",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxSquareActive: {
    backgroundColor: "#346960",
    borderColor: "#346960",
  },
  checkMarkWhite: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  textareaContainer: {
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: "#666666",
    backgroundColor: colors.background,
    padding: 14,
    height: 72,
  },
  detailsFieldInput: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#0F172A",
    textAlignVertical: "top",
    height: "160%",
  },
  outlinedNumberInputBox: {
    height: 40,
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: "#666666",
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    justifyContent: "center",
    marginBottom: 12,
  },
  numberInput: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#0F172A",
  },
  saveNumberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 4,
  },
  saveNumberLabelText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#0F172A",
  },
  estimateBreakdownCard: {
    backgroundColor: colors.background,
    borderRadius: 14,
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: "#666666",
  },
  estimateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  estimateLabel: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#000000",
  },
  estimateVal: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#000000",
  },
  separatorThin: {
    height: 0.5,
    backgroundColor: "#666666",
    marginVertical: 12,
  },
  estimateTotalLabel: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "700",
    color: "#000000",
  },
  estimateTotalVal: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "700",
    color: "#000000",
  },
  paymentMethodRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  paymentLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  // paymentIconPlaceholderBox: {
  //   width: 48,
  //   height: 36,
  //   borderRadius: 8,
  //   borderWidth: 1,
  //   borderColor: colors.description,
  //   justifyContent: "center",
  //   alignItems: "center",
  //   backgroundColor: colors.white,
  // },
  paymentBrandIcon: {
    width: 61,
    height: 37,
  },
  paymentBrandLabel: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#000000",
  },
  paymentCardMaskText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "500",
    color: "#000000",
  },
  paymentRadioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#666666",
    justifyContent: "center",
    alignItems: "center",
  },
  paymentRadioCircleActive: {
    borderColor: "#346960",
  },
  paymentRadioBullet: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  addNewCardBtn: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardAddIcon: {
    width: 20,
    height: 20,
  },
  addNewCardBtnText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#346960",
    fontWeight: "500",
  },
  policySection: {
    backgroundColor: colors.background,
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
  },
  policyHeaderTitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "500",
    color: "#000000",
    marginBottom: 8,
  },
  policyBulletPoint: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
    marginBottom: 4,
  },
  policyParagraph: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: "#666666",
    lineHeight: 18,
  },
  footerDock: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 24,
    paddingBottom: Platform.OS === "ios" ? 84 : 74,
    backgroundColor: "#FFF6E6",
  },
  bookMeActionBtn: {
    height: 55,
    backgroundColor: "#A87EE0",
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  bookMeActionBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  successBox: {
    width: width - 64,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    shadowColor: "rgba(0, 0, 0, 0.1)",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 5,
  },
  greenCheckCircleBadge: {
    width: 61,
    height: 61,
    borderRadius: 30.5,
    backgroundColor: "#00C64F",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  successCheckSymbol: {
    fontSize: 26,
    color: "#FFFFFF",
    fontWeight: "900",
  },
  successTitleText: {
    fontFamily: fonts.rubik,
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 8,
  },
  successSubtextParagraph: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#666666",
    textAlign: "center",
    lineHeight: 18,
    marginBottom: 40,
  },
  successDismissBtn: {
    alignSelf: "stretch",
    height: 55,
    backgroundColor: colors.secondary,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  successDismissBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
