import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function BookingCongratsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {/* <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Image
            source={require("../../../assets/icons/left-arrow.svg")}
            style={styles.backIcon}
            tintColor={colors.description}
            contentFit="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Congrats</Text> */}
      </View>

      <View style={styles.content}>
        <Image
          source={require("../../../assets/icons/congrats.svg")}
          style={styles.illustration}
          contentFit="contain"
        />

        <Text style={styles.title}>Session Booked!</Text>
        <Text style={styles.subtitle}>
          Your session with Robert Fox has been successfully scheduled. You can
          view details in your booking history.
        </Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.homeBtn}
            onPress={() => router.push("/(main)/(tabs)/home")}
          >
            <Text style={styles.homeBtnText}>Back to Home</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.messageBtn}
            onPress={() => router.push("/(main)/messages")}
          >
            <Text style={styles.messageBtnText}>Message Robert</Text>
          </TouchableOpacity>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  backButton: {
    padding: 5,
    marginRight: 10,
    justifyContent: "center",
  },
  backIcon: {
    width: 14,
    height: 14,
  },
  headerTitle: {
    fontFamily: fonts.rubik,
    fontSize: 22,
    color: colors.description,
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 150,
  },
  illustration: {
    width: 200,
    height: 200,
    marginBottom: 30,
  },
  title: {
    fontFamily: fonts.chocoShake,
    fontSize: 24,
    color: "#346960",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#475569",
    textAlign: "center",
    opacity: 0.7,
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: colors.background,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 60,
  },
  homeBtn: {
    flex: 1,
    backgroundColor: colors.white,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#346960",
    shadowColor: "rgba(52, 64, 84, 0.08)",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  homeBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: "#475569",
    fontWeight: "bold",
  },
  messageBtn: {
    flex: 1,
    backgroundColor: colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    shadowColor: "rgba(0, 0, 0, 0.16)",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  messageBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
});
