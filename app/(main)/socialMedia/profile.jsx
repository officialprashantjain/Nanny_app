import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { PROFILE_DUMMY_POSTS } from "./dummyData";

const PADDING_HORIZONTAL = 12;
const GAP = 2;

// Responsive sizing helper
const getResponsiveFontSize = (baseSize, width) => {
  const minWidth = 320;
  const maxWidth = 1024;
  const baselineWidth = 375;
  const scale = Math.min(
    Math.max(width / baselineWidth, minWidth / baselineWidth),
    maxWidth / baselineWidth,
  );
  return Math.round(baseSize * scale);
};

const getResponsivePadding = (width) => Math.max(Math.round(width * 0.032), 10);
const getResponsiveAvatarSize = (width) =>
  Math.max(Math.round(width * 0.22), 70);

export default function SocialProfileScreen() {
  const { width } = useWindowDimensions();
  const [activeTab, setActiveTab] = useState("grid");
  const router = useRouter();

  const responsivePadding = getResponsivePadding(width);
  const responsiveAvatarSize = getResponsiveAvatarSize(width);
  const responsiveNameSize = getResponsiveFontSize(20, width);
  const responsiveHandleSize = getResponsiveFontSize(14, width);
  const responsiveBioSize = getResponsiveFontSize(13, width);
  const responsiveTabLabelSize = getResponsiveFontSize(14, width);

  const numColumns = 3;

  const displayed = useMemo(() => {
    if (activeTab === "reels") {
      return PROFILE_DUMMY_POSTS.filter((item) => item.mediaType === "video");
    }
    return PROFILE_DUMMY_POSTS;
  }, [activeTab]);

  const thumbSize = Math.floor(
    (width - responsivePadding * 2 - GAP * 2) / numColumns,
  );

  const renderThumb = ({ item, index }) => {
    const source =
      item.mediaType === "image"
        ? item.mediaUris && item.mediaUris[0]
        : typeof item.videoUri === "string"
          ? { uri: item.videoUri }
          : item.videoUri;

    const isLastInRow = (index + 1) % numColumns === 0;

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => {
          // Find originally mapped index in PROFILE_DUMMY_POSTS so pagination ignores activeTab sub-filtering issues
          const actualIndex = PROFILE_DUMMY_POSTS.findIndex(
            (p) => p.id === item.id,
          );
          router.push({
            pathname: "/socialMedia",
            params: {
              fromProfile: "true",
              initialIndex: actualIndex >= 0 ? actualIndex.toString() : "0",
            },
          });
        }}
        style={{
          width: thumbSize,
          height: thumbSize,
          marginBottom: GAP,
          marginRight: isLastInRow ? 0 : GAP,
          borderRadius: 4,
          overflow: "hidden",
          backgroundColor: colors.lightGray,
        }}
      >
        <Image
          source={source}
          style={{ width: thumbSize, height: thumbSize }}
          contentFit="cover"
        />
        {item.mediaType === "video" && (
          <View style={styles.playOverlay} pointerEvents="none">
            <Ionicons name="play" size={12} color={colors.white} />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View
        style={[styles.headerWrap, { paddingHorizontal: responsivePadding }]}
      >
        <Image
          source={require("../../../assets/icons/nanny-image.svg")}
          style={[
            styles.avatar,
            {
              width: responsiveAvatarSize,
              height: responsiveAvatarSize,
              borderRadius: responsiveAvatarSize / 2,
            },
          ]}
          contentFit="cover"
        />
        <View style={styles.headerText}>
          <Text
            style={[styles.name, { fontSize: responsiveNameSize }]}
            numberOfLines={1}
          >
            Parth Sharma
          </Text>
          <Text
            style={[styles.handle, { fontSize: responsiveHandleSize }]}
            numberOfLines={1}
          >
            @parthsharma
          </Text>
          <Text
            style={[styles.bio, { fontSize: responsiveBioSize }]}
            numberOfLines={2}
          >
            Parenting tips, courses and short reels.
          </Text>
        </View>
      </View>

      <View style={[styles.tabsRow, { paddingHorizontal: responsivePadding }]}>
        <TouchableOpacity
          style={styles.tab}
          activeOpacity={0.8}
          onPress={() => setActiveTab("grid")}
        >
          <FontAwesome
            name="th"
            size={Math.round(18 * (width / 375))}
            color={activeTab === "grid" ? colors.primary : colors.description}
          />
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Text
              style={[
                styles.tabLabel,
                { fontSize: responsiveTabLabelSize },
                activeTab === "grid" && { color: colors.primary },
              ]}
            >
              Posts
            </Text>
          </View>
          {activeTab === "grid" && <View style={styles.activeIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          activeOpacity={0.8}
          onPress={() => setActiveTab("reels")}
        >
          <Ionicons
            name="logo-youtube"
            size={Math.round(18 * (width / 375))}
            color={activeTab === "reels" ? colors.primary : colors.description}
          />
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Text
              style={[
                styles.tabLabel,
                { fontSize: responsiveTabLabelSize },
                activeTab === "reels" && { color: colors.primary },
              ]}
            >
              Reels
            </Text>
          </View>
          {activeTab === "reels" && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
      </View>

      <View style={styles.gridWrap}>
        <FlatList
          data={displayed}
          keyExtractor={(i) => i.id}
          renderItem={renderThumb}
          numColumns={numColumns}
          scrollEnabled={true}
          columnWrapperStyle={{ justifyContent: "flex-start" }}
          contentContainerStyle={{ paddingHorizontal: responsivePadding }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  headerWrap: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 12,
  },
  avatar: {
    borderWidth: 3,
    borderColor: colors.primary,
  },
  headerText: { marginLeft: 14, flex: 1 },
  name: { fontFamily: fonts.chocoShake, color: colors.primary },
  handle: {
    fontFamily: fonts.rubik,
    color: colors.gray,
    marginTop: 4,
  },
  bio: {
    fontFamily: fonts.rubik,
    color: colors.description,
    marginTop: 8,
  },
  tabsRow: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
    paddingVertical: 8,
    justifyContent: "flex-start",
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
    paddingBottom: 6,
  },
  tabLabel: {
    marginLeft: 8,
    fontFamily: fonts.rubik,
    color: colors.description,
  },
  gridWrap: { marginTop: 12 },
  thumb: { width: "100%", height: "100%", overflow: "hidden" },
  playOverlay: {
    position: "absolute",
    right: 6,
    top: 6,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 6,
    borderRadius: 12,
  },
});
