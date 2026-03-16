import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { router } from "expo-router";
import { Fonts } from "../../../src/constants/fonts";
import OnboardingSlide from "../../../src/components/onboarding/OnboardingSlide";
import { Colors } from "../../../src/constants/colors";

const { width } = Dimensions.get("window");

import { Image } from "expo-image";

function WelcomeIllustration() {
  return (
    <View style={ill.wrapper}>
      <Image
        source={require("../../../assets/svgs/Woman.svg")}
        style={ill.image}
        contentFit="contain"
      />
    </View>
  );
}

export default function WelcomeScreen() {
  const handleSkip = () => router.replace("/main/signup/role-separator");
  const handleContinue = () => router.push("/main/onboarding/counsellors");

  return (
    <OnboardingSlide
      title="Welcome to Hey Shishu"
      subtitle={`Your go-to platform for live sessions and on-demand courses.\nWe're excited to help you learn and grow`}
      illustration={<WelcomeIllustration />}
      activeIndex={0}
      totalSlides={3}
      onSkip={handleSkip}
      onContinue={handleContinue}
      fontFamily={Fonts.regular}
    />
  );
}

const ill = StyleSheet.create({
  wrapper: {
    width: width * 0.8,
    height: width * 0.8,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
