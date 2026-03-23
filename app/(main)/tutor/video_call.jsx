import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useNavigation } from "@react-navigation/native";
import { CommonActions } from "@react-navigation/native";

const { width, height } = Dimensions.get("window");

export default function VideoCallScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [permission, requestPermission] = useCameraPermissions();
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [facing, setFacing] = useState("front");
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <View style={styles.container}>
      {/* Background Video Simulation (Tutor) */}
      <View style={styles.tutorVideoContainer}>
        <Image
          source={require("../../../assets/svgs/expert.svg")}
          style={styles.fullScreenVideo}
          contentFit="cover"
        />
        {/* Dark overlay for time readability */}
        <View style={styles.topOverlay} />
      </View>

      <SafeAreaView style={styles.safeContainer} edges={["top"]}>
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.headerInfo}>
            <Text style={styles.tutorName}>Robert Fox</Text>
            <Text style={styles.durationText}>{formatTime(callDuration)}</Text>
          </View>
        </View>

        {/* User PiP Window (Bottom Right) */}
        {!isCameraOff && permission?.granted && (
          <View style={styles.userPip}>
            <CameraView style={styles.pipVideo} facing={facing} />
            <View style={styles.pipBorder} />
          </View>
        )}

        {!permission?.granted && !isCameraOff && (
          <View style={styles.userPip}>
            <View
              style={[
                styles.pipVideo,
                {
                  backgroundColor: "#2C2C2E",
                  justifyContent: "center",
                  alignItems: "center",
                },
              ]}
            >
              <Text
                style={{ color: "white", fontSize: 10, textAlign: "center" }}
              >
                Camera{"\n"}Required
              </Text>
            </View>
          </View>
        )}

        {/* Bottom Control Bar */}
        <View
          style={[
            styles.controlsWrapper,
            { bottom: Math.max(insets.bottom, 20) },
          ]}
        >
          <BlurView
            intensity={Platform.OS === "ios" ? 40 : 100}
            tint="dark"
            style={styles.controlsBlur}
          >
            <View style={styles.controls}>
              <TouchableOpacity
                style={[styles.controlBtn, isMuted && styles.controlBtnActive]}
                onPress={() => setIsMuted(!isMuted)}
              >
                <Ionicons
                  name={isMuted ? "mic-off" : "mic"}
                  size={24}
                  color={Colors.white}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.controlBtn,
                  isCameraOff && styles.controlBtnActive,
                ]}
                onPress={() => setIsCameraOff(!isCameraOff)}
              >
                <Ionicons
                  name={isCameraOff ? "videocam-off" : "videocam"}
                  size={24}
                  color={Colors.white}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.hangupBtn}
                onPress={() => {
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
                  style={styles.hangupIcon}
                />
              </TouchableOpacity>

              <TouchableOpacity style={styles.controlBtn}>
                <Ionicons name="volume-high" size={24} color={Colors.white} />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.controlBtn}
                onPress={() =>
                  setFacing((current) =>
                    current === "front" ? "back" : "front",
                  )
                }
              >
                <Ionicons
                  name="camera-reverse"
                  size={24}
                  color={Colors.white}
                />
              </TouchableOpacity>
            </View>
          </BlurView>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  safeContainer: {
    flex: 1,
  },
  tutorVideoContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#1C1C1E",
  },
  fullScreenVideo: {
    width: "100%",
    height: "100%",
    opacity: 0.8,
  },
  topOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  headerInfo: {
    alignItems: "center",
  },
  tutorName: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
    marginBottom: 4,
  },
  durationText: {
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
    fontFamily: Fonts.regular,
  },
  userPip: {
    position: "absolute",
    bottom: 120,
    right: 20,
    width: 120,
    height: 180,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#2C2C2E",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.2)",
  },
  pipVideo: {
    width: "100%",
    height: "100%",
  },
  pipBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.1)",
  },
  controlsWrapper: {
    position: "absolute",
    left: 20,
    right: 20,
    borderRadius: 35,
    overflow: "hidden",
  },
  controlsBlur: {
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  controlBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  controlBtnActive: {
    backgroundColor: "rgba(255,59,48,0.3)",
  },
  hangupBtn: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.error || "#F44336",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  hangupIcon: {
    transform: [{ rotate: "135deg" }],
  },
});
