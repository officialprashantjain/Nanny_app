import React, { useEffect } from "react";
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
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";
import { CommonActions } from "@react-navigation/native";

const { height } = Dimensions.get("window");

export default function IncomingCallScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const timerRef = React.useRef(null);

  useEffect(() => {
    // If not clicked on hangup or call attend icon for 10 sec, fallback screen will open
    timerRef.current = setTimeout(() => {
      router.replace("/(main)/tutor/fallback_screen");
    }, 10000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.avatarLargeWrapper}>
          <View style={styles.avatarLarge}>
            <Image
              source={require("../../../assets/svgs/expert.svg")}
              style={styles.avatarImage}
              contentFit="cover"
            />
          </View>
        </View>

        <Text style={styles.callerName}>Robert Fox</Text>
        <Text style={styles.callStatus}>is video calling you...</Text>
      </View>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, 40) }, // Immersive screens might need more
        ]}
      >
        <TouchableOpacity
          style={styles.hangupBtn}
          onPress={() => {
            if (timerRef.current) clearTimeout(timerRef.current);
            navigation.dispatch(
              CommonActions.reset({
                index: 1,
                routes: [
                  { name: "(main)/tutor/contact_list" },
                  { name: "(main)/tutor/messages" },
                ],
              }),
            );
          }}
        >
          <Ionicons
            name="call"
            size={30}
            color={Colors.white}
            style={styles.rotatedIcon}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.acceptBtn}
          onPress={() => {
            if (timerRef.current) clearTimeout(timerRef.current);
            router.replace("/(main)/tutor/video_call");
          }}
        >
          <Ionicons name="call" size={30} color={Colors.white} />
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
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarLargeWrapper: {
    marginBottom: 20,
  },
  avatarLarge: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#EFF1F1",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "#F5F6F6",
    overflow: "hidden", // clip image
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  callerName: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.black,
    fontFamily: Fonts.regular,
    marginBottom: 8,
  },
  callStatus: {
    fontSize: 16,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 60,
  },
  hangupBtn: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#F44336",
    justifyContent: "center",
    alignItems: "center",
  },
  acceptBtn: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
  },
  rotatedIcon: {
    transform: [{ rotate: "135deg" }],
  },
});
