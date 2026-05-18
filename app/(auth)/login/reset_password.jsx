import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";
import { SignUpHeader } from "../../../components/SignUpHeader";
import { CustomButton } from "../../../components/CustomButton";
import { CustomInput } from "../../../components/CustomInput";
import { CustomImage as Image } from "../../../components/CustomImage";

export default function ResetPasswordScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState("");

  const handlePhoneChange = (text) => {
    const numericValue = text.replace(/[^0-9]/g, "");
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
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.subtitle}>
            Enter your phone number to reset your password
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
            title="Get Instruction"
            onPress={() =>
              router.push({
                pathname: "/(auth)/login/otp",
                params: { type: "reset" },
              })
            }
            disabled={phone.length !== 10}
            style={{
              borderRadius: 30,
            }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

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
    marginBottom: 8,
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
});
