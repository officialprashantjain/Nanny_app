import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { colors } from "../constants/color";
import { fonts } from "../constants/font";

export const CustomButton = ({
  title,
  onPress,
  style,
  textStyle,
  disabled,
}) => (
  <TouchableOpacity
    style={[styles.button, style, disabled && styles.disabledButton]}
    onPress={disabled ? null : onPress}
    activeOpacity={disabled ? 1 : 0.8}
    disabled={disabled}
  >
    <Text style={[styles.text, textStyle]}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.secondary, // Purple #A87EE0
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginVertical: 10,
  },
  text: {
    color: colors.white,
    fontSize: 18,
    fontFamily: fonts.rubikBold,
    fontWeight: "bold",
  },
  disabledButton: {
    backgroundColor: colors.secondary + "80", // 50% opacity
  },
});
