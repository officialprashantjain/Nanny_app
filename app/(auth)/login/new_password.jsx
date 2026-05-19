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

export default function NewPasswordScreen() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isValidPassword = (pass) => {
    return (
      pass.length >= 8 &&
      /[a-zA-Z]/.test(pass) &&
      /\d/.test(pass) &&
      /[!@#$%^&*(),.?":{}|<>]/.test(pass)
    );
  };

  const passwordsMatch = password === confirmPassword;

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right", "bottom"]}
    >
      <SignUpHeader />

      <KeyboardAvoidingView behavior="padding" style={styles.content}>
        <View style={styles.topSection}>
          <Text style={styles.title}>Set new password</Text>
          <Text style={styles.subtitle}>
            Create a new password for your account
          </Text>

          <Text style={styles.sublabel}>New Password</Text>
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

          <Text style={[styles.sublabel, { marginTop: 15 }]}>
            Confirm Password
          </Text>
          <CustomInput
            leftIcon={
              <Image
                source={require("../../../assets/icons/lock.svg")}
                style={{ width: 24, height: 24 }}
                contentFit="contain"
              />
            }
            rightIcon={
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <Image
                  source={
                    showConfirmPassword
                      ? require("../../../assets/icons/eyeopen.svg")
                      : require("../../../assets/icons/eyeclose.svg")
                  }
                  style={{ width: 24, height: 24 }}
                  contentFit="contain"
                />
              </TouchableOpacity>
            }
            placeholder="••••••••"
            secureTextEntry={!showConfirmPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            inputStyle={{ borderColor: colors.description }}
          />
        </View>

        <View style={styles.footer}>
          <CustomButton
            title="Reset Password"
            onPress={() => router.replace("/(auth)/login/email")}
            disabled={!isValidPassword(password) || !passwordsMatch}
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
  footer: {
    marginBottom: 60,
  },
});
