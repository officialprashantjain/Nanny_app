import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { CustomImage as Image } from '../../../components/CustomImage';
import ConfettiCannon from "react-native-confetti-cannon";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";
import { CustomButton } from "../../../components/CustomButton";

const { width } = Dimensions.get("window");

export default function CongratsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ConfettiCannon
        count={200}
        origin={{ x: width / 2, y: -50 }}
        autoStart={true}
        fadeOut={true}
        fallSpeed={3000}
      />
      <View style={styles.content}>
        <View style={styles.topSection}>
          <View style={styles.imageContainer}>
            <Image
              source={require("../../../assets/icons/congrats.svg")}
              style={styles.congratsIcon}
              contentFit="contain"
            />
          </View>

          <Text style={styles.title}>Congratulations!</Text>
          <Text style={styles.subtitle}>
            You have signed up successfully. Go to home & start exploring
            courses
          </Text>
        </View>

        <View style={styles.footer}>
          <CustomButton
            title="Continue"
            onPress={() => router.replace("/(main)/home")}
            style={{
              borderRadius: 30,
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 40,
    justifyContent: "space-between",
    alignItems: "center",
  },
  topSection: {
    alignItems: "center",
    width: "100%",
    marginTop: 160,
  },
  imageContainer: {
    width: 250,
    height: 250,
    marginBottom: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  congratsIcon: {
    width: "100%",
    height: "100%",
  },
  title: {
    fontFamily: fonts.chocoShake,
    fontSize: 32,
    color: colors.primary,
    textAlign: "center",
    marginBottom: 15,
  },
  subtitle: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    textAlign: "center",
    lineHeight: 24,
  },
  footer: {
    width: "100%",
    marginBottom: 100,
  },
});
