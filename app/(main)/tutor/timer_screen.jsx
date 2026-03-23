import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  interpolate,
  Extrapolate,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function TimerScreen() {
  const [seconds, setSeconds] = useState(10);
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, {
      duration: 10000,
      easing: Easing.linear,
    });
  }, []);

  useEffect(() => {
    if (seconds > 0) {
      const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      router.replace("/(main)/tutor/incoming_call");
    }
  }, [seconds]);

  // Right half reveals from 0-5s (-180 to 0 degrees)
  const rightInternalStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      progress.value,
      [0, 0.5],
      [-180, 0],
      Extrapolate.CLAMP,
    );
    return {
      transform: [{ rotate: `${rotate}deg` }],
    };
  });

  // Left half reveals from 5-10s (-180 to 0 degrees)
  const leftInternalStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      progress.value,
      [0.5, 1],
      [-180, 0],
      Extrapolate.CLAMP,
    );
    return {
      transform: [{ rotate: `${rotate}deg` }],
    };
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Navigation */}
      <View style={styles.topNav}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtnRow}
        >
          <Image
                        source={require("../../../assets/svgs/back-arrow.svg")}
                        style={styles.backIcon}
                        contentFit="contain"
                      />
          <Text style={styles.navTitle}>Processing</Text>
        </TouchableOpacity>
      </View>

      {/* Profile Header - Card */}
      <View style={styles.profileCard}>
        <View style={styles.tutorHeaderInfo}>
          <View style={styles.avatarMiniPlaceholder}>
            <Image
              source={require("../../../assets/svgs/expert.svg")}
              style={styles.avatarImage}
              contentFit="cover"
            />
          </View>
          <View>
            <Text style={styles.headerName}>Robert Fox</Text>
            <Text style={styles.headerStatus}>MATHS</Text>
          </View>
        </View>

        <View style={styles.onlineBox}>
          <View style={styles.onlineDotSimple} />
          <Text style={styles.onlineText}>Online</Text>
        </View>
      </View>

      <View style={styles.content}>
        {/* Timer Circle */}
        <View style={styles.timerContainer}>
          <View style={styles.timerCircle}>
            {/* Background Track Ring */}
            <View style={styles.backgroundCircle} />

            {/* Right Half Container (Reveals 0-5s) */}
            <View style={[styles.circleHalf, styles.rightHalfContainer]}>
              <Animated.View
                style={[styles.innerCircle, { left: -100 }, rightInternalStyle]}
              >
                <View style={[styles.progressSegment, styles.rightSegment]} />
              </Animated.View>
            </View>

            {/* Left Half Container (Reveals 5-10s) */}
            <View style={[styles.circleHalf, styles.leftHalfContainer]}>
              <Animated.View
                style={[styles.innerCircle, { left: 0 }, leftInternalStyle]}
              >
                <View style={[styles.progressSegment, styles.leftSegment]} />
              </Animated.View>
            </View>

            {/* Inner hole to create ring effect */}
            <View style={styles.innerHole} />

            <View style={styles.timerInner}>
              <Text style={styles.timerText}>
                00:{seconds < 10 ? `0${seconds}` : seconds}
              </Text>
            </View>
          </View>
          <View style={styles.requestSentTag}>
            <Text style={styles.requestSentText}>Request Sent!</Text>
          </View>
        </View>

        <Text style={styles.description}>
          Robert Fox has up to 10 min to accept your{"\n"}
          request, Please wait for his request.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  topNav: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtnRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  backIcon: {
    width : 20,
    height : 20,
  },
  navTitle: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: Fonts.regular,
    color: Colors.black,
    marginLeft: 8,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 16,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border?.light || "#EAEAEA",
  },
  tutorHeaderInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
  },
  avatarMiniPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#EFF1F1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    position: "relative",
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  headerName: {
    fontSize: 16,
    fontWeight: "700",
    fontFamily: Fonts.regular,
    color: Colors.black,
  },
  headerStatus: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  onlineBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0FDF4",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#DCFCE7",
  },
  onlineDotSimple: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#4CAF50",
    marginRight: 6,
  },
  onlineText: {
    fontSize: 12,
    color: Colors.ui.green,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingTop: 40,
  },
  timerContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  timerCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    position: "relative",
  },
  backgroundCircle: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 100,
    borderWidth: 10,
    borderColor: "#E0EDED",
  },
  circleHalf: {
    position: "absolute",
    width: 100,
    height: 200,
    top: 0,
    overflow: "hidden",
  },
  rightHalfContainer: {
    right: 0,
    borderTopRightRadius: 100,
    borderBottomRightRadius: 100,
  },
  leftHalfContainer: {
    left: 0,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
  },
  innerCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    position: "absolute",
  },
  progressSegment: {
    width: 100,
    height: 200,
    backgroundColor: "#4CAF50",
    position: "absolute",
  },
  rightSegment: {
    right: 0,
    borderTopRightRadius: 100,
    borderBottomRightRadius: 100,
  },
  leftSegment: {
    left: 0,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
  },
  innerHole: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: Colors.white,
    position: "absolute",
  },
  timerInner: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  timerText: {
    fontSize: 48,
    fontWeight: "800",
    fontFamily: Fonts.regular,
    color: Colors.black,
  },
  requestSentTag: {
    backgroundColor: "#E0EDED",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  requestSentText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#5D7B7B",
    fontFamily: Fonts.regular,
  },
  description: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 60,
  },
});
