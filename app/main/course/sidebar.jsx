import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";

const MODULES = [
  {
    id: "cog",
    icon: "flash-outline",
    title: "Cognitive Development",
    subItems: ["Overview", "Synopsis", "Video", "Sub Modules"],
    expanded: true,
  },
  {
    id: "emo",
    icon: "flash-outline",
    title: "Emotional Intelligence",
    subItems: ["Overview", "Synopsis", "Video", "Sub Modules"],
    expanded: false,
  },
  {
    id: "soc",
    icon: "flash-outline",
    title: "Social Skills",
    subItems: ["Overview", "Synopsis", "Video", "Sub Modules"],
    expanded: false,
  },
  {
    id: "cre",
    icon: "flash-outline",
    title: "Creative Expression",
    subItems: ["Overview", "Synopsis", "Video", "Sub Modules"],
    expanded: false,
  },
];

export default function SidebarScreen() {
  const [expanded, setExpanded] = useState("cog");

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id));

  const SUB_ITEM_ROUTES = {
    Overview: "/main/course/overview",
    Synopsis: "/main/course/synopsis",
    Video: "/main/course/playing",
    "Sub Modules": "/main/course/sub-module/submodules",
  };

  const navigate = (sub) => {
    const route = SUB_ITEM_ROUTES[sub];
    if (route) router.push(route);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Modules</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <Ionicons name="close" size={22} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {MODULES.map((mod) => (
          <View key={mod.id}>
            {/* Module Row */}
            <TouchableOpacity
              style={styles.moduleRow}
              onPress={() => toggle(mod.id)}
            >
              <View style={styles.moduleLeft}>
                <Image
                  source={require("../../../assets/svgs/thundar.svg")}
                  style={{ width: 18, height: 18 }}
                  contentFit="contain"
                  tintColor={Colors.primary}
                />
                <Text style={styles.moduleTitle}>{mod.title}</Text>
              </View>
              <Ionicons
                name={expanded === mod.id ? "chevron-down" : "chevron-forward"}
                size={18}
                color={Colors.text.light}
              />
            </TouchableOpacity>

            {/* Sub Items — each wired to its screen */}
            {expanded === mod.id &&
              mod.subItems.map((sub) => (
                <TouchableOpacity
                  key={sub}
                  style={styles.subItem}
                  onPress={() => navigate(sub)}
                >
                  <View style={styles.subDot} />
                  <Text style={styles.subText}>{sub}</Text>
                </TouchableOpacity>
              ))}

            <View style={styles.divider} />
          </View>
        ))}
      </ScrollView>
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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: Colors.primary,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
  closeBtn: {
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 20,
    padding: 4,
  },
  moduleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginVertical: 6,
  },
  moduleLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  moduleTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  subItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 44,
    paddingVertical: 10,
    backgroundColor: Colors.neutral.lightest,
    gap: 10,
  },
  subDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  subText: {
    fontSize: 13,
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.neutral.lighter,
  },
});
