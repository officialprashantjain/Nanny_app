import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";
import { SignUpHeader } from "../../../components/SignUpHeader";
import { CustomButton } from "../../../components/CustomButton";
import { CustomInput } from "../../../components/CustomInput";
import { CustomImage as Image } from "../../../components/CustomImage";

export default function PhoneScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState("");

  const handlePhoneChange = (text) => {
    // Only allow numbers
    const numericValue = text.replace(/[^0-9]/g, "");
    // Limit to 10 digits
    if (numericValue.length <= 10) {
      setPhone(numericValue);
    }
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right", "bottom"]}
    >
      <SignUpHeader />

      <KeyboardAvoidingView behavior="padding" style={styles.content}>
        <View style={styles.topSection}>
          <Text style={styles.title}>Enter your number</Text>
          <Text style={styles.subtitle}>
            Enter your phone number to receive verification code.
          </Text>
          <Text style={styles.sublabel}>Mobile number</Text>
          <View style={styles.phoneInputContainer}>
            <View style={styles.countryCode}>
              <Image
                source={require("../../../assets/icons/india.svg")}
                style={styles.flagIcon}
                contentFit="contain"
              />
              <Text style={styles.countryText}>+91</Text>
            </View>
            <View style={styles.inputWrapper}>
              <CustomInput
                placeholder="123 456 7890"
                keyboardType="numeric"
                value={phone}
                onChangeText={handlePhoneChange}
                inputStyle={{ borderColor: colors.description }}
                maxLength={10}
              />
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <CustomButton
            title="Continue"
            onPress={() => router.push("/(auth)/signup/otp")}
            disabled={phone.length !== 10}
            style={{
              borderRadius: 30,
            }}
          />
          <View style={styles.loginLink}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
              <Text style={styles.linkText}>Log in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

import { TouchableOpacity } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 40,
    justifyContent: "space-between",
  },
  topSection: {
    alignItems: "flex-start",
  },
  title: {
    fontFamily: fonts.chocoShake,
    fontSize: 28,
    color: colors.primary,
    textAlign: "left",
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    textAlign: "left",
    marginBottom: 40,
  },
  sublabel: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    fontWeight: "bold",
  },
  phoneInputContainer: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    gap: 10,
  },
  countryCode: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.description,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 58,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: 90,
    gap: 8,
  },
  flagIcon: {
    width: 24,
    height: 18,
  },
  countryText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    fontWeight: "500",
  },
  inputWrapper: {
    flex: 1,
  },
  footer: {
    marginBottom: 60,
  },
  loginLink: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  footerText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
  },
  linkText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: colors.primary,
    fontWeight: "bold",
  },
});
