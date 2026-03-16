import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Colors } from "../../../constants/colors";
import { Fonts } from "../../../constants/fonts";

const SocialLogins = () => {
  return (
    <View style={styles.container}>
      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.line} />
      </View>

      <TouchableOpacity style={styles.socialButton} activeOpacity={0.7}>
        <Image
          source={require("../../../assets/svgs/Google.svg")}
          style={styles.socialIcon}
          contentFit="contain"
        />
        <Text style={styles.socialButtonText}>Continue with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton} activeOpacity={0.7}>
        <Image
          source={require("../../../assets/svgs/Facebook.svg")}
          style={styles.socialIcon}
          contentFit="contain"
        />
        <Text style={styles.socialButtonText}>Continue with Facebook</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    width: "100%",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#E6E6E6",
  },
  orText: {
    marginHorizontal: 15,
    color: Colors.text.secondary,
    fontSize: 14,
    fontFamily: Fonts.regular,
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E6E6E6",
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  socialIcon: {
    width: 24,
    height: 24,
  },
  socialButtonText: {
    marginLeft: 10,
    fontSize: 15,
    color: "#333",
    fontWeight: "500",
    fontFamily: Fonts.regular,
  },
});

export default SocialLogins;
