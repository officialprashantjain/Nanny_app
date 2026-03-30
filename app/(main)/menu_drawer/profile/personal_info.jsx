import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Dimensions,
  ActivityIndicator,
  Alert,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";
import AuthService from "../../../../src/services/authServices";

const { width } = Dimensions.get("window");

const PersonalInfo = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    gender: "",
    email: "",
    phone: "",
    education: "",
    university: "",
  });

  const [showGenderDropdown, setShowGenderDropdown] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Temporary picker states
  const [tempYear, setTempYear] = useState(new Date().getFullYear() - 20);
  const [tempMonth, setTempMonth] = useState(1);
  const [tempDay, setTempDay] = useState(1);

  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await AuthService.getCustomerProfile();
        if (res?.data?.customer) {
          const user = res.data.customer;
          setFormData({
            fullName: user.fullName || "",
            dob: user.dob || "01-01-2000",
            gender:
              user.gender[0].toUpperCase() + user.gender.slice(1) ||
              "Not specified",
            email: user.email || "",
            phone: user.phoneNumber || "",
            education: user.education || "",
            university: user.university || "",
          });
        }
      } catch (err) {
        Alert.alert("Error", "Failed to fetch profile details.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) return "Full name is required.";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      return "A valid email is required.";
    return null; // Passes
  };

  const handleSave = async () => {
    const errorMsg = validateForm();
    if (errorMsg) {
      Alert.alert("Validation Error", errorMsg);
      return;
    }
    setSaving(true);
    try {
      await AuthService.updateCustomerProfile({
        fullName: formData.fullName,
        dob: formData.dob,
        gender: formData.gender.toLowerCase(),
        email: formData.email,
        education: formData.education,
        university: formData.university,
      });
      Alert.alert("Success", "Profile information updated successfully.");
      router.back();
    } catch (err) {
      Alert.alert("Error", "Could not save profile changes.");
    } finally {
      setSaving(false);
    }
  };

  const renderDatePickerModal = () => {
    return (
      <Modal visible={showDatePicker} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Birth Date</Text>
            <View style={styles.pickerRow}>
              <TextInput
                style={styles.pickerInput}
                keyboardType="number-pad"
                placeholder="DD"
                maxLength={2}
                value={String(tempDay)}
                onChangeText={(t) => setTempDay(parseInt(t) || "")}
              />
              <Text style={{ fontSize: 20 }}>/</Text>
              <TextInput
                style={styles.pickerInput}
                keyboardType="number-pad"
                placeholder="MM"
                maxLength={2}
                value={String(tempMonth)}
                onChangeText={(t) => setTempMonth(parseInt(t) || "")}
              />
              <Text style={{ fontSize: 20 }}>/</Text>
              <TextInput
                style={[styles.pickerInput, { width: 70 }]}
                keyboardType="number-pad"
                placeholder="YYYY"
                maxLength={4}
                value={String(tempYear)}
                onChangeText={(t) => setTempYear(parseInt(t) || "")}
              />
            </View>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setShowDatePicker(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  { backgroundColor: Colors.primary },
                ]}
                onPress={() => {
                  updateField(
                    "dob",
                    `${tempDay < 10 ? "0" + tempDay : tempDay}-${tempMonth < 10 ? "0" + tempMonth : tempMonth}-${tempYear}`,
                  );
                  setShowDatePicker(false);
                }}
              >
                <Text style={[styles.modalButtonText, { color: Colors.white }]}>
                  Confirm
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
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
            style={{ width: 24, height: 24 }}
          />
          <Text style={styles.headerTitle}>Personal Information</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {loading ? (
          <ActivityIndicator
            size="large"
            color={Colors.primary}
            style={{ marginTop: 40 }}
          />
        ) : (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>Personal Information</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full name</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={formData.fullName}
                  placeholder="Enter your full name"
                  placeholderTextColor={Colors.neutral.medium}
                  onChangeText={(val) => updateField("fullName", val)}
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                <Text style={styles.label}>Birth date</Text>
                <TouchableOpacity
                  style={styles.inputContainer}
                  onPress={() => setShowDatePicker(true)}
                >
                  <Text
                    style={[
                      styles.input,
                      {
                        color: formData.dob
                          ? Colors.neutral.darker
                          : Colors.neutral.medium,
                      },
                    ]}
                  >
                    {formData.dob || "DD-MM-YYYY"}
                  </Text>
                  <Ionicons
                    name="calendar-outline"
                    size={20}
                    color={Colors.neutral.medium}
                  />
                </TouchableOpacity>
              </View>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Gender</Text>
                <TouchableOpacity
                  style={styles.inputContainer}
                  onPress={() => setShowGenderDropdown(!showGenderDropdown)}
                >
                  <Text style={styles.input}>
                    {formData.gender || "Select"}
                  </Text>
                  <Ionicons
                    name="chevron-down"
                    size={20}
                    color={Colors.neutral.medium}
                  />
                </TouchableOpacity>
                {showGenderDropdown && (
                  <View style={styles.dropdownModal}>
                    {["Male", "Female", "Other"].map((opt) => (
                      <TouchableOpacity
                        key={opt}
                        style={styles.dropdownItem}
                        onPress={() => {
                          updateField("gender", opt);
                          setShowGenderDropdown(false);
                        }}
                      >
                        <Text style={styles.dropdownText}>{opt}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email Address</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={formData.email}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholder="Enter your email"
                  placeholderTextColor={Colors.neutral.medium}
                  onChangeText={(val) => updateField("email", val)}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone (Locked)</Text>
              <View
                style={[
                  styles.inputContainer,
                  { backgroundColor: "#F3F4F6", borderColor: "#E5E7EB" },
                ]}
              >
                <TextInput
                  style={[styles.input, { color: Colors.neutral.medium }]}
                  value={formData.phone}
                  keyboardType="phone-pad"
                  editable={false}
                />
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color={Colors.neutral.medium}
                />
              </View>
            </View>

            <Text style={[styles.sectionTitle, { marginTop: 20 }]}>
              Your education
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Education</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={formData.education}
                  placeholder="e.g. B.Tech, M.D."
                  placeholderTextColor={Colors.neutral.medium}
                  onChangeText={(val) => updateField("education", val)}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>University</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={formData.university}
                  placeholder="e.g. University of Rajasthan"
                  placeholderTextColor={Colors.neutral.medium}
                  onChangeText={(val) => updateField("university", val)}
                />
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Save Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.saveButton, (saving || loading) && { opacity: 0.7 }]}
          onPress={handleSave}
          disabled={saving || loading}
        >
          {saving ? (
            <ActivityIndicator color={Colors.white} />
          ) : (
            <Text style={styles.saveButtonText}>Save Details</Text>
          )}
        </TouchableOpacity>
      </View>

      {renderDatePickerModal()}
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
  headerTitle: {
    fontSize: 18,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    fontWeight: "700",
  },
  scrollContent: {
    paddingBottom: 100,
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
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: Colors.neutral.darker,
    marginBottom: 8,
    fontFamily: Fonts.regular,
  },
  inputContainer: {
    height: 50,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: "#FAFAFA",
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: Colors.neutral.darker,
  },
  row: {
    flexDirection: "row",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  saveButton: {
    backgroundColor: Colors.primary,
    height: 55,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  saveButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontFamily: Fonts.regular,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: width * 0.85,
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: Fonts.regular,
    fontWeight: "700",
    marginBottom: 20,
  },
  pickerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 30,
  },
  pickerInput: {
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 8,
    padding: 10,
    width: 50,
    textAlign: "center",
    fontSize: 16,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    gap: 15,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#F3F4F6",
  },
  modalButtonText: {
    fontSize: 16,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    fontWeight: "600",
  },
  dropdownModal: {
    position: "absolute",
    top: 55,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 10,
    zIndex: 99,
    elevation: 5,
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  dropdownText: {
    fontSize: 15,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
});

export default PersonalInfo;
