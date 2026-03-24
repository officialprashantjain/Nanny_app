import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { getCourseDetails } from "../../../src/services/courseService";

export default function SidebarScreen() {
  const { courseId, moduleId: initialModuleId } = useLocalSearchParams();
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expanded, setExpanded] = useState(initialModuleId);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!courseId) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const result = await getCourseDetails(courseId);
        // result is { success, data: { course, modules... } }
        const data = result?.data || result;
        setModules(data.modules || []);
        if (!expanded && data.modules?.length > 0) {
          setExpanded(data.modules[0]._id);
        }
      } catch (err) {
        console.error("SidebarScreen: Failed to fetch:", err);
        setError("Failed to load modules");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [courseId]);

  const toggle = (id) => setExpanded((prev) => (prev === id ? null : id));

  const SUB_ITEM_ROUTES = {
    Overview: "/(main)/course/overview",
    Synopsis: "/(main)/course/synopsis",
    Video: "/(main)/course/playing",
    "Sub Modules": "/(main)/course/sub-module/submodules",
  };

  const navigate = (sub, moduleId) => {
    const route = SUB_ITEM_ROUTES[sub];
    if (route) {
      router.push({
        pathname: route,
        params: { courseId, moduleId }
      });
    }
  };

  if (loading) {
    return (
      <View style={styles.centerState}>
        <ActivityIndicator size="small" color={Colors.primary} />
      </View>
    );
  }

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
        {modules.map((mod) => (
          <View key={mod._id}>
            {/* Module Row */}
            <TouchableOpacity
              style={styles.moduleRow}
              onPress={() => toggle(mod._id)}
            >
              <View style={styles.moduleLeft}>
                <Image
                  source={require("../../../assets/svgs/thundar.svg")}
                  style={{ width: 18, height: 18 }}
                  contentFit="contain"
                  tintColor={Colors.primary}
                />
                <Text style={styles.moduleTitle} numberOfLines={1}>{mod.title}</Text>
              </View>
              <Ionicons
                name={expanded === mod._id ? "chevron-down" : "chevron-forward"}
                size={18}
                color={Colors.text.light}
              />
            </TouchableOpacity>

            {/* Sub Items — each wired to its screen */}
            {expanded === mod._id &&
              ["Overview", "Synopsis", "Video", "Sub Modules"].map((sub) => (
                <TouchableOpacity
                  key={sub}
                  style={styles.subItem}
                  onPress={() => navigate(sub, mod._id)}
                >
                  <View style={styles.subDot} />
                  <Text style={styles.subText}>{sub}</Text>
                </TouchableOpacity>
              ))}

            <View style={styles.divider} />
          </View>
        ))}
        {modules.length === 0 && !loading && (
          <Text style={styles.emptyText}>No modules found.</Text>
        )}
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
  centerState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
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
  emptyText: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    textAlign: "center",
    marginTop: 50,
  },
});
