import React from "react";
import { TouchableOpacity, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Colors } from "../../../constants/colors";
import { Fonts } from "../../../constants/fonts";

const AuthHeader = () => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.back()}
      activeOpacity={0.7}
    >
      <Ionicons name="chevron-back" size={24} color={Colors.text.secondary} />
      <Text style={styles.backText}>Back</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 5,
  },
  backText: {
    fontSize: 16,
    color: Colors.text.secondary,
    marginLeft: 4,
    fontFamily: Fonts.regular,
  },
});

export default AuthHeader;
