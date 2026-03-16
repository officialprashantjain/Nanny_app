import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../../../constants/colors";
import { Fonts } from "../../../constants/fonts";

const AuthTitle = ({ title, description, align = "left" }) => {
  const alignmentStyle = {
    textAlign: align,
  };

  const containerAlignment = {
    alignItems: align === "center" ? "center" : "flex-start",
  };

  return (
    <View style={[styles.container, containerAlignment]}>
      <Text style={[styles.title, alignmentStyle]}>{title}</Text>
      {description && (
        <Text style={[styles.description, alignmentStyle]}>{description}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    marginTop: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    fontFamily: Fonts.regular,
  },
  description: {
    fontSize: 14,
    color: Colors.text.secondary,
    lineHeight: 20,
    fontFamily: Fonts.regular,
  },
});

export default AuthTitle;
