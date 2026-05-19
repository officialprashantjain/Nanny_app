import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { colors } from "../constants/color";
import { fonts } from "../constants/font";

export const SignUpHeader = ({ title = "Back", showBack = true }) => {
  const router = useRouter();

  return (
    <View style={styles.header}>
      {showBack && (
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backArrow}>{"<"}</Text>
          <Text style={styles.backText}>{title}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: colors.background,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  backArrow: {
    fontFamily: fonts.rubik,
    fontSize: 25,
    color: colors.description,
    fontWeight: "bold",
    marginRight: 12,
    marginTop: -5,
  },
  backText: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    color: colors.description,
    fontWeight: "bold",
  },
});
