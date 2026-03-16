import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "../../constants/colors";
import PaginationDots from "./PaginationDots";

const { width, height } = Dimensions.get("window");

/**
 * OnboardingSlide – Reusable slide layout
 * Props:
 *  - title: string
 *  - subtitle: string
 *  - illustration: ReactNode   
 *  - activeIndex: number      
 *  - totalSlides: number
 *  - onSkip: function
 *  - onContinue: function
 *  - fontFamily: string        
 */
export default function OnboardingSlide({
  title,
  subtitle,
  illustration,
  activeIndex,
  totalSlides,
  onSkip,
  onContinue,
  fontFamily,
}) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Illustration Area */}
        <View style={styles.illustrationArea}>{illustration}</View>

        {/* Divider line */}
        {/* <View style={styles.divider} /> */}

        {/* Text Content */}
        <View style={styles.textArea}>
          <Text style={[styles.title, fontFamily ? { fontFamily } : {}]}>
            {title}
          </Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>

        {/* Pagination Dots */}
        <View style={styles.dotsArea}>
          <PaginationDots total={totalSlides} activeIndex={activeIndex} />
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.skipBtn}
            onPress={onSkip}
            activeOpacity={0.7}
          >
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.continueBtn}
            onPress={onContinue}
            activeOpacity={0.8}
          >
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background.screen,
  },
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: Colors.background.screen,
  },
  illustrationArea: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 24,
  },
//   divider: {
//     width: "85%",
//     height: 1,
//     backgroundColor: "#E5E7EB",
//     marginBottom: 20,
//   },
  textArea: {
    width: "80%",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 18,
    color: Colors.text.primary,
    textAlign: "center",
    fontWeight: "600",
    marginBottom: 10,
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.text.secondary,
    textAlign: "center",
    lineHeight: 20,
  },
  dotsArea: {
    marginBottom: 28,
  },
  buttonRow: {
    flexDirection: "row",
    width: "85%",
    gap: 12,
    marginBottom: 32,
  },
  skipBtn: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.button.outlineBorder,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
  },
  skipText: {
    fontSize: 14,
    color: Colors.text.primary,
    fontWeight: "500",
  },
  continueBtn: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    backgroundColor: Colors.button.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  continueText: {
    fontSize: 14,
    color: Colors.button.primaryText,
    fontWeight: "600",
  },
});
