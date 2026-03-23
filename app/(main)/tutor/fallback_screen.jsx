import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router, useNavigation } from "expo-router";
import { CommonActions } from "@react-navigation/native";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function FallbackScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      {/* <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Requesting</Text>
      </View> */}

      <View style={styles.content}>
        <Image
          source={require("../../../assets/svgs/Illustration (1).svg")}
          style={styles.illustration}
          contentFit="contain"
        />
        <Text style={styles.title}>Oops! No Response</Text>
        <Text style={styles.description}>
          Robert Fox didn't respond your request.{"\n"}
          Please check our support team.
        </Text>
      </View>

      {/* Footer Buttons */}
      <View
        style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 24) }]}
      >
        <TouchableOpacity
          style={styles.supportBtn}
          onPress={() =>
            navigation.dispatch(
              CommonActions.reset({
                index: 1,
                routes: [
                  { name: "(main)/tutor/contact_list" },
                  { name: "(main)/tutor/messages" },
                ],
              }),
            )
          }
        >
          <Text style={styles.supportText}>Open Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.againBtn}
          onPress={() => router.push("/(main)/tutor/session_request")}
        >
          <Text style={styles.againText}>Request Again</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    fontFamily: Fonts.regular,
    color: Colors.black,
    textAlign: "center",
    marginRight: 32,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  illustration: {
    width: width * 0.7,
    height: width * 0.7,
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    fontFamily: Fonts.regular,
    color: Colors.black,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    textAlign: "center",
    lineHeight: 22,
  },
  footer: {
    flexDirection: "row",
    padding: 24,
    gap: 12,
  },
  supportBtn: {
    flex: 1,
    height: 54,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    justifyContent: "center",
    alignItems: "center",
  },
  supportText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  againBtn: {
    flex: 1,
    height: 54,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  againText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
