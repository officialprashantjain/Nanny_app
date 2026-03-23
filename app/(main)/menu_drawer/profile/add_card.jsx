import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {Image} from "expo-image";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";

const AddNewCard = () => {
  const [formData, setFormData] = useState({
    cardHolder: "Shishu H",
    cardNumber: "**** **** **** 7865",
    expiry: "02/27",
    cvv: "***",
  });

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
          <Text style={styles.headerTitle}>Add New Card</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Card details</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Card holder</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={formData.cardHolder}
                onChangeText={(val) =>
                  setFormData({ ...formData, cardHolder: val })
                }
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Card Number</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={formData.cardNumber}
                keyboardType="numeric"
                onChangeText={(val) =>
                  setFormData({ ...formData, cardNumber: val })
                }
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>Expiry</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={formData.expiry}
                  placeholder="MM/YY"
                  onChangeText={(val) =>
                    setFormData({ ...formData, expiry: val })
                  }
                />
              </View>
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>CVV</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={formData.cvv}
                  secureTextEntry
                  keyboardType="numeric"
                  onChangeText={(val) => setFormData({ ...formData, cvv: val })}
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Save Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Add New Card</Text>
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
   backIcon: {
    width: 20,
    height: 20,
  },
  headerTitle: {
    fontSize: 17,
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

export default AddNewCard;
