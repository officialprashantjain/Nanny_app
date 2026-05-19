import React, { useEffect } from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/(onboarding)/onboarding_screen");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.imageContainer1}>
          <Image
            source={require("../../../assets/icons/heyshishu-logo.svg")}
            style={styles.congratsIcon}
            contentFit="contain"
          />
        </View>
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={require("../../../assets/icons/splashscreen.svg")}
          style={styles.character}
          contentFit="contain"
          contentPosition="left bottom"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 30,
  },

  title: {
    fontFamily: fonts.chocoShake,
    fontSize: 48,
    color: colors.primary,
    fontWeight: "400",
    marginTop: -500,
  },
  imageContainer1: {
    width: 380,
    height: 380,
    alignItems: "center",
  },

  congratsIcon: {
    width: "100%",
    height: "100%",
  },
  imageContainer: {
    position: "absolute",
    bottom: 0,
    left: Platform.OS === "ios" ? -120 : -135,
  },

  character: {
    width: 750,
    height: 750,
  },
});
