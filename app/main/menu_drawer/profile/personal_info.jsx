import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";

const { width } = Dimensions.get("window");

const PersonalInfo = () => {
  const [formData, setFormData] = useState({
    fullname: "Sishu H",
    dob: "02-10-2004",
    gender: "Male",
    email: "shishuh@gmail.com",
    phone: "+91 777338215",
    education: "B.Tech",
    university: "University of Rajasthan",
  });

  const [showGenderDropdown, setShowGenderDropdown] = useState(false);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Image source={require("../../../../assets/svgs/back-arrow.svg")} style={{ width: 24, height: 24 }} />
          <Text style={styles.headerTitle}>Personal Information</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Personal Information</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full name</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={formData.fullname}
                onChangeText={(val) => updateField("fullname", val)}
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>Birth date</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={formData.dob}
                  onChangeText={(val) => updateField("dob", val)}
                />
                <Ionicons
                  name="calendar-outline"
                  size={20}
                  color={Colors.neutral.medium}
                />
              </View>
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Gender</Text>
              <TouchableOpacity
                style={styles.inputContainer}
                onPress={() => setShowGenderDropdown(!showGenderDropdown)}
              >
                <Text style={styles.input}>{formData.gender}</Text>
                <Ionicons
                  name="chevron-down"
                  size={20}
                  color={Colors.neutral.medium}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={formData.email}
                keyboardType="email-address"
                onChangeText={(val) => updateField("email", val)}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={formData.phone}
                keyboardType="phone-pad"
                onChangeText={(val) => updateField("phone", val)}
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
                onChangeText={(val) => updateField("university", val)}
              />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Save Details</Text>
        </TouchableOpacity>
      </View>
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
});

export default PersonalInfo;
