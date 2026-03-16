import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import AuthTitle from "../../../src/components/ui/auth/AuthTitle";

const RoleSeparator = () => {
  const [selectedRole, setSelectedRole] = React.useState(null);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    router.push("/main/signup/enter-phone");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <AuthTitle
          title={`Welcome to Hey Shishu!\nWhat's your child's age?`}
          description="Select an option from below"
          align="center"
        />

        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={[
              styles.option,
              selectedRole === "2-3" && styles.selectedOption,
            ]}
            onPress={() => handleRoleSelect("2-3")}
            activeOpacity={0.7}
          >
            <Text style={styles.optionEmoji}>👶</Text>
            <Text
              style={[
                styles.optionText,
                selectedRole === "2-3" && styles.selectedOptionText,
              ]}
            >
              2-3 yrs
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.option,
              selectedRole === "4-7" && styles.selectedOption,
            ]}
            onPress={() => handleRoleSelect("4-7")}
            activeOpacity={0.7}
          >
            <Text style={styles.optionEmoji}>👦</Text>
            <Text
              style={[
                styles.optionText,
                selectedRole === "4-7" && styles.selectedOptionText,
              ]}
            >
              4-7 yrs
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Already have an account?{" "}
            <Text style={styles.linkText} onPress={() => {}}>
              Login
            </Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.screen,
  },
  content: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: "center",
  },
  optionsContainer: {
    marginTop: 30,
    gap: 15,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E6E6E6",
    backgroundColor: "#fff",
  },
  selectedOption: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  optionEmoji: {
    fontSize: 20,
    marginRight: 12,
  },
  optionText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
    fontFamily: Fonts.regular,
  },
  selectedOptionText: {
    color: Colors.white,
  },
  footer: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: Colors.text.secondary,
    fontFamily: Fonts.regular,
  },
  linkText: {
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
});

export default RoleSeparator;
