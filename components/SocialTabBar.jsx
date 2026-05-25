import React from "react";
import { View, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import { CustomImage as Image } from "./CustomImage";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../constants/color";

const { width } = Dimensions.get("window");

export function SocialTabBar({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();

  const focusedOptions = descriptors[state.routes[state.index].key].options;

  const router = useRouter();

  if (focusedOptions.tabBarStyle?.display === "none") {
    return null;
  }

  return (
    <View style={[styles.container, { bottom: insets.bottom + 0 }]}>
      <View style={styles.tabBar}>
        {/* Custom Home Icon to navigate out of Social Media */}
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push("/(main)/home")}
        >
          <Image
            source={require("../assets/icons/home-nav.svg")}
            style={styles.icon}
            contentFit="contain"
          />
        </TouchableOpacity>

        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          let icon;

          if (route.name === "index") {
            icon = isFocused
              ? require("../assets/icons/feed.svg")
              : require("../assets/icons/feed2.svg");
          } else if (route.name === "reels") {
            icon = isFocused
              ? require("../assets/icons/reel1.svg")
              : require("../assets/icons/reel.svg");
          } else if (route.name === "create") {
            const createIcon = isFocused
              ? require("../assets/icons/add.svg")
              : require("../assets/icons/add.svg");

            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                style={styles.createButtonWrapper}
                activeOpacity={0.8}
              >
                <View
                  style={[
                    styles.floatingButtonInner,
                    {
                      backgroundColor: isFocused
                        ? colors.secondary
                        : colors.white,
                    },
                  ]}
                >
                  <Image
                    source={createIcon}
                    style={[
                      styles.floatingIcon,
                      !isFocused && { opacity: 0.4 },
                    ]}
                    contentFit="contain"
                  />
                </View>
              </TouchableOpacity>
            );
          } else if (route.name === "profile") {
            icon = isFocused
              ? require("../assets/icons/userPro.svg")
              : require("../assets/icons/userProDefault.svg");
          }

          if (!icon) return null;

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tabItem}
            >
              <Image
                source={icon}
                style={[styles.icon, isFocused && styles.iconFocused]}
                contentFit="contain"
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    width: width,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: colors.white,
    width: "100%",
    height: 70,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "space-evenly",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 10,
  },
  tabItem: {
    width: 50,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 28,
    height: 28,
    opacity: 0.4,
  },
  iconFocused: {
    opacity: 1,
  },
  createButtonWrapper: {
    width: 60,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  floatingButtonInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.secondary,
    justifyContent: "center",
    alignItems: "center",
    top: -15, // Pushes the center button out into a floating layout
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 4,
    borderColor: colors.white, // Gives it a clean cutout boundary against the background
  },
  floatingIcon: {
    width: 24,
    height: 24,
  },
});
