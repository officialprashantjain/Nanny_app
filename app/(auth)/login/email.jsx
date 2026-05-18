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
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";
import { SignUpHeader } from "../../../components/SignUpHeader";
import { CustomButton } from "../../../components/CustomButton";
import { CustomInput } from "../../../components/CustomInput";

export default function LoginEmailScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPassword = (pass) => {
    return (
      pass.length >= 8 &&
      /[a-zA-Z]/.test(pass) &&
      /\d/.test(pass) &&
      /[!@#$%^&*(),.?":{}|<>]/.test(pass)
    );
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right", "bottom"]}
    >
      <SignUpHeader />

      <KeyboardAvoidingView behavior="padding" style={styles.content}>
        <View style={styles.topSection}>
          <Text style={styles.title}>Login with Email</Text>
          <Text style={styles.subtitle}>
            Enter your email and password to access your account
          </Text>

          <Text style={styles.sublabel}>Email</Text>
          <CustomInput
            leftIcon={
              <Image
                source={require("../../../assets/icons/mail.svg")}
                style={{ width: 24, height: 24 }}
                contentFit="contain"
              />
            }
            placeholder="johndoe@example.com"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            inputStyle={{ borderColor: colors.description }}
          />

          <Text style={[styles.sublabel, { marginTop: 15 }]}>Password</Text>
          <CustomInput
            leftIcon={
              <Image
                source={require("../../../assets/icons/lock.svg")}
                style={{ width: 24, height: 24 }}
                contentFit="contain"
              />
            }
            rightIcon={
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Image
                  source={
                    showPassword
                      ? require("../../../assets/icons/eyeopen.svg")
                      : require("../../../assets/icons/eyeclose.svg")
                  }
                  style={{ width: 24, height: 24 }}
                  contentFit="contain"
                />
              </TouchableOpacity>
            }
            placeholder="••••••••"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            inputStyle={{ borderColor: colors.description }}
          />

          <TouchableOpacity
            style={styles.forgotPassword}
            onPress={() => router.push("/(auth)/login/reset_password")}
          >
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <CustomButton
            title="Login"
            onPress={() => router.replace("/(main)/home")}
            disabled={!isValidEmail(email) || !isValidPassword(password)}
            style={{
              borderRadius: 30,
            }}
          />

          <TouchableOpacity
            style={styles.phoneLoginButton}
            onPress={() => router.push("/(auth)/login")}
          >
            <Text style={styles.phoneLoginText}>Login with Phone Number</Text>
          </TouchableOpacity>

          <View style={styles.signUpLink}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
              <Text style={styles.linkText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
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
  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: 8,
  },
  forgotPasswordText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: colors.secondary,
    fontWeight: "bold",
  },
  footer: {
    marginBottom: 60,
  },
  phoneLoginButton: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.description,
    borderRadius: 30,
    padding: 16,
    alignItems: "center",
    marginTop: 12,
  },
  phoneLoginText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    fontWeight: "bold",
  },
  signUpLink: {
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
