import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import AuthService from "@/src/services/authServices";
import { saveToken, removeToken } from "@/src/utils/storage";
import { Alert } from "react-native";
import { Colors } from "@/src/constants/colors";
import { Fonts } from "@/src/constants/fonts";
import AuthHeader from "@/src/components/ui/auth/AuthHeader";
import AuthTitle from "@/src/components/ui/auth/AuthTitle";
import AuthButton from "@/src/components/ui/auth/AuthButton";

const OTP_LENGTH = 4;

const VerifyOtp = () => {
  const { phoneNumber, countryCode } = useLocalSearchParams();
  const [otp, setOtp] = React.useState(new Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = React.useState(false);
  const inputs = React.useRef([]);

  const handleInputChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < OTP_LENGTH - 1) {
      inputs.current[index + 1].focus();
    }
  };

  const handleBackspace = (index) => {
    if (otp[index] === "" && index > 0) {
      inputs.current[index - 1].focus();
    }
    const newOtp = [...otp];
    newOtp[index] = "";
    setOtp(newOtp);
  };

  const handleContinue = async () => {
    const otpValue = otp.join("");
    if (otpValue.length < OTP_LENGTH) {
      Alert.alert("Error", "Please enter the full 4-digit verification code.");
      return;
    }

    try {
      setLoading(true);
      const body = {
        phoneNumber,
        countryCode,
        otp: Number(otpValue),
      };

      const res = await AuthService.verifyOtpPhoneNumber(body);
      
      if (res?.token) {
        console.log('VERIFY-OTP: Token received and already saved by AuthService:', JSON.stringify(res).substring(0, 100));
        // small delay to ensure AsyncStorage has synced
        await new Promise(resolve => setTimeout(resolve, 200));
        router.replace("/(auth)/subscription"); // navigate after token save
      } else {
        Alert.alert("Error", "Could not retrieve session token. Please try again.");
      }
    } catch (error) {
      console.error("Verification Error:", error);
      Alert.alert("Error", error?.response?.data?.message || "Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <AuthHeader />
        <View style={styles.content}>
          <AuthTitle
            title="Enter verification code"
            description={`Enter the verification code sent to ${countryCode || '+91'} ${phoneNumber}`}
          />

          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputs.current[index] = ref)}
                style={styles.otpInput}
                value={digit}
                onChangeText={(text) => handleInputChange(text, index)}
                onKeyPress={({ nativeEvent }) => {
                  if (nativeEvent.key === "Backspace") {
                    handleBackspace(index);
                  }
                }}
                keyboardType="numeric"
                maxLength={1}
                editable={!loading}
              />
            ))}
          </View>

          <AuthButton
            title="Continue"
            onPress={handleContinue}
            disabled={otp.some((d) => d === "") || loading}
            loading={loading}
          />

          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>
              Didn't receive the code?{" "}
              <Text style={styles.timerText}>Resend in 39 seconds</Text>
            </Text>
          </View>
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
  otpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 15,
    marginTop: 30,
    marginBottom: 20,
  },
  otpInput: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderColor: "#E6E6E6",
    borderRadius: 8,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    backgroundColor: "#fff",
    fontFamily: Fonts.regular,
  },
  resendContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  resendText: {
    fontSize: 14,
    color: Colors.text.secondary,
    fontFamily: Fonts.regular,
  },
  timerText: {
    color: "#666",
    fontWeight: "500",
    fontFamily: Fonts.regular,
  },
});

export default VerifyOtp;
