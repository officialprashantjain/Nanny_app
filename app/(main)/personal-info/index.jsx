import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function PersonalInfoScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [universityId, setUniversityId] = useState("");
  const [major, setMajor] = useState("");
  const [university, setUniversity] = useState("");
  const [showUniversityDropdown, setShowUniversityDropdown] = useState(false);
  const [showMajorDropdown, setShowMajorDropdown] = useState(false);

  const COLLEGES = [
    "Harvard University",
    "Stanford University",
    "Massachusetts Institute of Technology",
    "University of Oxford",
    "University of Cambridge",
    "Indian Institute of Technology Delhi",
    "Indian Institute of Management Bangalore",
    "University of Delhi",
  ];

  const MAJORS = [
    "Computer Science",
    "Mechanical Engineering",
    "Electrical Engineering",
    "Business Administration",
    "Medicine",
    "Arts & Humanities",
    "Psychology",
    "Economics",
  ];

  const toggleUniversity = () => {
    setShowUniversityDropdown(!showUniversityDropdown);
    setShowMajorDropdown(false);
  };

  const toggleMajor = () => {
    setShowMajorDropdown(!showMajorDropdown);
    setShowUniversityDropdown(false);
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
        <Text style={styles.headerTitle}>Personal information</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.inputGroup}>
          <Text style={styles.title}>Personal info</Text>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter your full name"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputWithIcon}>
            <Image
              source={require("../../../assets/icons/mail.svg")}
              style={styles.inputIcon}
              tintColor="#9CA3AF"
            />
            <TextInput
              style={styles.inputIconInput}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              placeholder="Enter your email"
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone Number</Text>
          <View style={styles.phoneInputContainer}>
            <View style={styles.countryCodeBox}>
              <Image
                source={require("../../../assets/icons/india.svg")}
                style={styles.countryFlag}
              />
              <Text style={styles.countryCodeText}>+91</Text>
              <Image
                source={require("../../../assets/icons/left-arrow.svg")}
                style={[
                  styles.dropdownIconSmall,
                  { transform: [{ rotate: "-90deg" }] },
                ]}
              />
            </View>
            <TextInput
              style={styles.phoneInput}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholder="Enter phone number"
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.title}>Your Education</Text>
          <Text style={styles.label}>University ID</Text>
          <TextInput
            style={styles.input}
            value={universityId}
            onChangeText={setUniversityId}
            placeholder="e.g. 12345678"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Major</Text>
          <TouchableOpacity style={styles.dropdownButton} onPress={toggleMajor}>
            <Text
              style={[
                styles.dropdownButtonText,
                !major && { color: "#9CA3AF" },
              ]}
            >
              {major || "Select or Type Major"}
            </Text>
            <Image
              source={require("../../../assets/icons/left-arrow.svg")}
              style={[
                styles.dropdownIconSmall,
                { transform: [{ rotate: "-90deg" }] },
              ]}
            />
          </TouchableOpacity>
          {showMajorDropdown && (
            <ScrollView style={styles.inlineDropdown} nestedScrollEnabled>
              {MAJORS.filter((m) =>
                m.toLowerCase().includes(major.toLowerCase()),
              ).map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.collegeItem}
                  onPress={() => {
                    setMajor(item);
                    setShowMajorDropdown(false);
                  }}
                >
                  <Text style={styles.collegeText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>University</Text>
          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={toggleUniversity}
          >
            <Text
              style={[
                styles.dropdownButtonText,
                !university && { color: "#9CA3AF" },
              ]}
            >
              {university || "Select or Type University"}
            </Text>
            <Image
              source={require("../../../assets/icons/left-arrow.svg")}
              style={[
                styles.dropdownIconSmall,
                { transform: [{ rotate: "-90deg" }] },
              ]}
            />
          </TouchableOpacity>
          {showUniversityDropdown && (
            <ScrollView style={styles.inlineDropdown} nestedScrollEnabled>
              {COLLEGES.filter((c) =>
                c.toLowerCase().includes(university.toLowerCase()),
              ).map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.collegeItem}
                  onPress={() => {
                    setUniversity(item);
                    setShowUniversityDropdown(false);
                  }}
                >
                  <Text style={styles.collegeText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={() => router.push("/(main)/profile")}
        >
          <Text style={styles.saveBtnText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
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
    padding: 20,
    paddingBottom: 120,
  },
  inputGroup: {
    marginBottom: 20,
  },
  title: {
    fontFamily: fonts.chocoShake,
    fontSize: 25,
    color: colors.primary,
    marginBottom: 20,
  },
  label: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    fontWeight: "700",
    marginBottom: 8,
  },
  labelHint: {
    fontWeight: "400",
    opacity: 0.6,
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 16,
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
  },
  inputWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 15,
    paddingHorizontal: 15,
  },
  inputIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  inputIconRight: {
    width: 20,
    height: 20,
    marginLeft: 10,
  },
  inputIconInput: {
    flex: 1,
    paddingVertical: 16,
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
  },
  phoneInputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  countryCodeBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 16,
    marginRight: 10,
  },
  countryFlag: {
    width: 24,
    height: 16,
    marginRight: 8,
  },
  countryCodeText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    marginRight: 4,
  },
  dropdownIconSmall: {
    width: 10,
    height: 10,
    opacity: 0.5,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 16,
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
  },
  dropdownButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 16,
  },
  dropdownButtonText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
  },
  inlineDropdown: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 15,
    marginTop: 8,
    maxHeight: 200,
    width: "100%",
    overflow: "hidden",
  },
  collegeItem: {
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  collegeText: {
    fontSize: 14,
    fontFamily: fonts.rubik,
    color: colors.description,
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
