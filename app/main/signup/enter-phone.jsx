import React, { useState } from "react";
import { Image } from "expo-image";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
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
// import SocialLogins from "../../../src/components/ui/auth/SocialLogins";
import { Ionicons } from "@expo/vector-icons";

const EnterPhone = () => {
  const [phone, setPhone] = useState("");

  const handleContinue = () => {
    router.push("/main/signup/verify-otp");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <AuthHeader />
        <View style={styles.content}>
          <AuthTitle
            title="Enter your number"
            description="Enter your phone number to receive verification code."
          />

          <AuthInput
            label="Mobile Number"
            value={phone}
            onChangeText={setPhone}
            placeholder="555-0113"
            keyboardType="phone-pad"
            leftElement={
              <View style={styles.countryCodeFixed}>
                <Text style={styles.emojiFlagSmall}>🇮🇳</Text>
                <Text style={styles.countryText}>+91</Text>
              </View>
            }
          />

          <AuthButton
            title="Continue"
            onPress={handleContinue}
            disabled={!phone}
          />

          <TouchableOpacity style={styles.loginLink}>
            <Text style={styles.loginText}>
              Already have an account?{" "}
              <Text style={styles.linkText}>Login</Text>
            </Text>
          </TouchableOpacity>

          {/* <SocialLogins /> */}
        </View>
      </ScrollView>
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
  loginLink: {
    marginTop: 20,
    alignItems: "center",
  },
  loginText: {
    fontSize: 14,
    color: Colors.text.secondary,
    fontFamily: Fonts.regular,
  },
  linkText: {
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
  countryCodeFixed: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
    borderRightWidth: 1,
    borderRightColor: "#E6E6E6",
    paddingRight: 10,
  },
  emojiFlagSmall: {
    fontSize: 18,
    marginRight: 6,
  },
  countryText: {
    fontSize: 16,
    color: "#333",
    fontFamily: Fonts.regular,
  },
});

export default EnterPhone;
