import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import AuthHeader from "../../../src/components/ui/auth/AuthHeader";
import AuthTitle from "../../../src/components/ui/auth/AuthTitle";
import AuthInput from "../../../src/components/ui/auth/AuthInput";
import AuthButton from "../../../src/components/ui/auth/AuthButton";
import { Ionicons } from "@expo/vector-icons";

const MAJORS = [
  "Computer Science Engineering",
  "Mechanical Engineering",
  "Business Administration",
  "Graphic Design",
  "Psychology",
  "Data Science",
  "Medicine",
];

const UNIVERSITIES = [
  "University of Philadelphia",
  "Stanford University",
  "MIT",
  "University of Cambridge",
  "Oxford University",
  "Indian Institute of Technology",
];

const Education = () => {
  const [edu, setEdu] = useState({
    universityId: "",
    major: "",
    university: "",
  });

  const [pickerConfig, setPickerConfig] = useState({
    visible: false,
    title: "",
    data: [],
    onSelect: () => {},
  });

  const handleOpenPicker = (type) => {
    if (type === "major") {
      setPickerConfig({
        visible: true,
        title: "Select Major",
        data: MAJORS,
        onSelect: (item) => setEdu({ ...edu, major: item }),
      });
    } else if (type === "university") {
      setPickerConfig({
        visible: true,
        title: "Select University",
        data: UNIVERSITIES,
        onSelect: (item) => setEdu({ ...edu, university: item }),
      });
    }
  };

  const handleContinue = () => {
    router.push("/main/signup/upload-photo");
  };

  const DropdownTrigger = ({ value, placeholder, onPress }) => (
    <TouchableOpacity style={styles.dropdownTrigger} onPress={onPress}>
      <Text style={[styles.dropdownText, !value && styles.placeholderText]}>
        {value || placeholder}
      </Text>
      <Ionicons name="chevron-down" size={20} color="#666" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <AuthHeader />
        <View style={styles.content}>
          <AuthTitle
            title="Your education"
            description="Provide your educational information"
          />

          <AuthInput
            label="University ID"
            value={edu.universityId}
            onChangeText={(text) => setEdu({ ...edu, universityId: text })}
            placeholder="189204 8923"
          />

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Major</Text>
            <DropdownTrigger
              value={edu.major}
              placeholder="Select the major"
              onPress={() => handleOpenPicker("major")}
            />
          </View>

          <View style={styles.fieldContainer}>
            <Text style={styles.label}>University</Text>
            <DropdownTrigger
              value={edu.university}
              placeholder="Select the university"
              onPress={() => handleOpenPicker("university")}
            />
          </View>

          <AuthButton title="Continue" onPress={handleContinue} />
        </View>
      </ScrollView>

      <Modal
        visible={pickerConfig.visible}
        transparent={true}
        animationType="slide"
        onRequestClose={() =>
          setPickerConfig({ ...pickerConfig, visible: false })
        }
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setPickerConfig({ ...pickerConfig, visible: false })}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{pickerConfig.title}</Text>
              <TouchableOpacity
                onPress={() =>
                  setPickerConfig({ ...pickerConfig, visible: false })
                }
              >
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <FlatList
              data={pickerConfig.data}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.pickerItem}
                  onPress={() => {
                    pickerConfig.onSelect(item);
                    setPickerConfig({ ...pickerConfig, visible: false });
                  }}
                >
                  <Text style={styles.pickerItemText}>{item}</Text>
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.screen,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 10,
  },
  content: {
    flex: 1,
    marginTop: 20,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#333",
    marginBottom: 8,
    fontWeight: "500",
    fontFamily: Fonts.regular,
  },
  dropdownTrigger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#E6E6E6",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 50,
    backgroundColor: "#fff",
  },
  dropdownText: {
    fontSize: 16,
    color: "#333",
    fontFamily: Fonts.regular,
  },
  placeholderText: {
    color: "#999",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
    maxHeight: "60%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: Fonts.regular,
    color: "#333",
  },
  pickerItem: {
    paddingVertical: 15,
  },
  pickerItemText: {
    fontSize: 16,
    color: "#333",
    fontFamily: Fonts.regular,
  },
  separator: {
    height: 1,
    backgroundColor: "#F0F0F0",
  },
});

export default Education;
