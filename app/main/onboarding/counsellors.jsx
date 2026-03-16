import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { router } from "expo-router";
import { Fonts } from "../../../src/constants/fonts";
import OnboardingSlide from "../../../src/components/onboarding/OnboardingSlide";
import { Colors } from "../../../src/constants/colors";
import { Image } from "expo-image";

const { width } = Dimensions.get("window");

function CounsellorsIllustration() {
  return (
    <View style={ill.wrapper}>
      <Image
        source={require("../../../assets/svgs/Live Course.svg")}
        style={ill.image}
        contentFit="contain"
      />
    </View>
  );
}

export default function CounsellorsScreen() {
  const handleSkip = () => router.replace("/main/signup/role-separator");
  const handleContinue = () => router.push("/main/onboarding/quizzes");

  return (
    <OnboardingSlide
      title="Live Session with Counsellors"
      subtitle={`Join live with top counsellors. Session-based counselling\nwith real-time feedback and support.`}
      illustration={<CounsellorsIllustration />}
      activeIndex={1}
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
