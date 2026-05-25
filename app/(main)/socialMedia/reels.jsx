import React, { useState, useCallback, memo } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Dimensions,
  StatusBar,
  Share,
} from "react-native";
import { CustomImage as Image } from "../../../components/CustomImage";
import { ReportModal } from "../../../components/ReportModal";
import { useVideoPlayer, VideoView } from "expo-video";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FontAwesome, Ionicons, Feather, Entypo } from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

const { width, height } = Dimensions.get("window");

const DUMMY_REELS = [
  {
    id: "1",
    videoUri: require("../../../assets/icons/reel3.mp4"),
    mediaType: "video",
    user: {
      name: "rht__yt",
      avatar: require("../../../assets/icons/nanny-image.svg"),
    },
    likes: 1240,
    comments: 89,
    shares: 34,
    isLiked: false,
    isFollowing: false,
    caption: "Baby Care 😅🤣 #life #funny #viral #reels #trending",
  },
  {
    id: "2",
    videoUri: require("../../../assets/icons/reel2.mp4"),
    mediaType: "video",
    user: {
      name: "priya_sharma",
      avatar: require("../../../assets/icons/expert-image.svg"),
    },
    likes: 3420,
    comments: 210,
    shares: 67,
    isLiked: true,
    isFollowing: true,
    caption:
      "Sensory play activities for kids! 👶✨ Try this at home #parenting #kids #learning",
  },
  {
    id: "3",
    videoUri: require("../../../assets/icons/reel1.mp4"),
    mediaType: "video",
    user: {
      name: "dr.sarah_w",
      avatar: require("../../../assets/icons/nanny-image.svg"),
    },
    likes: 892,
    comments: 44,
    shares: 12,
    isLiked: false,
    isFollowing: false,
    caption:
      "Essential baby tips for first-time parents 💊 #health #baby #pediatrician",
  },
  {
    id: "4",
    videoUri: require("../../../assets/icons/reel4.mp4"),
    mediaType: "video",
    user: {
      name: "dr.sarah_w",
      avatar: require("../../../assets/icons/nanny-image.svg"),
    },
    likes: 892,
    comments: 44,
    shares: 12,
    isLiked: false,
    isFollowing: false,
    caption:
      "Essential baby tips for first-time parents 💊 #health #baby #pediatrician",
  },
  {
    id: "5",
    videoUri: require("../../../assets/icons/reel5.mp4"),
    mediaType: "video",
    user: {
      name: "dr.sarah_w",
      avatar: require("../../../assets/icons/nanny-image.svg"),
    },
    likes: 892,
    comments: 44,
    shares: 12,
    isLiked: false,
    isFollowing: false,
    caption:
      "Essential baby tips for first-time parents 💊 #health #baby #pediatrician",
  },
];

const ReelVideo = memo(({ videoUri, isActive, isPaused, isMuted }) => {
  const source = React.useMemo(() => {
    return typeof videoUri === "string" ? { uri: videoUri } : videoUri;
  }, [videoUri]);
  const player = useVideoPlayer(source, (p) => {
    p.loop = true;
    p.muted = isMuted;
  });

  React.useEffect(() => {
    if (isActive && !isPaused) {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive, isPaused, player, videoUri]);

  React.useEffect(() => {
    player.muted = isMuted;
  }, [isMuted, player]);

  return (
    <VideoView
      player={player}
      style={StyleSheet.absoluteFill}
      contentFit="cover"
      nativeControls={false}
    />
  );
});

const ReelItem = memo(
  ({
    item,
    index,
    activeIndex,
    isActive,
    isMuted,
    toggleLike,
    toggleFollow,
    onMuteToggle,
    onShare,
    onReport,
  }) => {
    const [expanded, setExpanded] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const scale = useSharedValue(1);

    // Reset pause state every time this reel becomes the active one
    React.useEffect(() => {
      if (isActive) {
        setIsPaused(false);
      }
    }, [isActive]);

    // This keeps exactly 3 players in memory (Prev, Current, Next)
    const isNear = isActive || Math.abs(index - activeIndex) <= 1;

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handleVideoTap = () => setIsPaused((prev) => !prev);

    const handleLike = () => {
      toggleLike(item.id);
      scale.value = withSequence(
        withTiming(1.3, { duration: 300 }),
        withTiming(1, { duration: 300 }),
      );
    };

    const captionWords = item.caption.split(" ");
    const shortCaption = captionWords.slice(0, 5).join(" ");
    const hasMore = captionWords.length > 5;
    const formatCount = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n);

    return (
      <View style={styles.reelContainer}>
        <StatusBar hidden />

        <View style={StyleSheet.absoluteFill}>
          {isNear ? (
            item.mediaType === "image" ? (
              <Image
                source={{ uri: item.videoUri }}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
              />
            ) : (
              <ReelVideo
                videoUri={item.videoUri}
                isActive={isActive}
                isPaused={isPaused}
                isMuted={isMuted}
              />
            )
          ) : (
            <View
              style={[StyleSheet.absoluteFill, { backgroundColor: "#111" }]}
            />
          )}

          {/* Transparent overlay strictly above the video to ensure it intercepts ALL touches */}
          <TouchableWithoutFeedback onPress={handleVideoTap}>
            <View style={StyleSheet.absoluteFill}>
              {isPaused && (
                <View style={styles.pauseOverlay}>
                  <Ionicons
                    name="play"
                    size={60}
                    color="rgba(255,255,255,0.75)"
                  />
                </View>
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>

        <TouchableOpacity
          style={styles.muteBtn}
          onPress={onMuteToggle}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isMuted ? "volume-mute" : "volume-high"}
            size={20}
            color={colors.white}
          />
        </TouchableOpacity>

        <View style={styles.sidebar}>
          <View style={styles.sidebarAction}>
            <TouchableOpacity onPress={handleLike} activeOpacity={0.8}>
              <Animated.View style={animatedStyle}>
                <FontAwesome
                  name={item.isLiked ? "heart" : "heart-o"}
                  size={28}
                  color={item.isLiked ? colors.border : colors.white}
                />
              </Animated.View>
            </TouchableOpacity>
            <Text style={styles.sidebarCount}>{formatCount(item.likes)}</Text>
          </View>

          {/* <View style={styles.sidebarAction}>
          <TouchableOpacity activeOpacity={0.8}>
            <Ionicons name="chatbubble-outline" size={28} color={colors.white} />
          </TouchableOpacity>
          <Text style={styles.sidebarCount}>{formatCount(item.comments)}</Text>
        </View> */}

          <View style={styles.sidebarAction}>
            <TouchableOpacity onPress={() => onShare(item)} activeOpacity={0.8}>
              <Feather name="send" size={26} color={colors.white} />
            </TouchableOpacity>
            <Text style={styles.sidebarCount}>{formatCount(item.shares)}</Text>
          </View>

          <View style={styles.sidebarAction}>
            <TouchableOpacity
              onPress={() => onReport(item)}
              activeOpacity={0.8}
            >
              <Entypo
                name="dots-three-vertical"
                size={22}
                color={colors.white}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomInfo}>
          <View style={styles.userRow}>
            <Image
              source={item.user.avatar}
              style={styles.avatar}
              contentFit="cover"
            />
            <Text style={styles.username}>{item.user.name}</Text>
            {/* <TouchableOpacity
            style={[styles.followBtn, item.isFollowing && styles.followingBtn]}
            onPress={() => toggleFollow(item.id)}
            activeOpacity={0.8}
          >
            <Text style={[styles.followText, item.isFollowing && styles.followingText]}>
              {item.isFollowing ? 'Following' : 'Follow'}
            </Text>
          </TouchableOpacity> */}
          </View>

          <TouchableOpacity
            onPress={() => setExpanded(!expanded)}
            activeOpacity={0.9}
          >
            <Text style={styles.caption}>
              {expanded || !hasMore ? (
                captionWords.map((word, i) => (
                  <Text
                    key={i}
                    style={[
                      styles.captionWord,
                      word.startsWith("#") && styles.hashtag,
                    ]}
                  >
                    {word}{" "}
                  </Text>
                ))
              ) : (
                <>
                  <Text style={styles.captionWord}>{shortCaption} </Text>
                  <Text style={styles.seeMore}>...more</Text>
                </>
              )}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  },
);

export default function ReelsScreen() {
  const { newReelUri, newCaption, newMediaType } = useLocalSearchParams();
  const [reels, setReels] = useState(DUMMY_REELS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [reportModalVisible, setReportModalVisible] = useState(false);
  const insets = useSafeAreaInsets();

  const handleNativeShare = async (item) => {
    try {
      const dummyPostUrl =
        "https://heyshishu.com/app/reel/" + (item?.id || "share");
      const message = `Check out this amazing reel on HeyShishu! ${dummyPostUrl}`;
      await Share.share({
        message: message,
        url: dummyPostUrl,
        title: "HeyShishu Reel",
      });
    } catch (error) {
      console.log(error.message);
    }
  };

  React.useEffect(() => {
    if (newReelUri && !reels.some((r) => r.videoUri === newReelUri)) {
      const newReel = {
        id: `local-${Date.now()}`,
        videoUri: newReelUri,
        user: {
          name: "You", // Assuming "Me" for currently logged-in user
          avatar: require("../../../assets/icons/nanny-image.svg"),
        },
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false,
        isFollowing: false,
        caption: newCaption || "",
        mediaType: newMediaType || "video",
      };
      setReels((prev) => [newReel, ...prev]);
      setActiveIndex(0);
    }
  }, [newReelUri, newCaption]);

  useFocusEffect(
    useCallback(() => {
      return () => setActiveIndex(-1);
    }, []),
  );

  const toggleLike = (id) => {
    setReels((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              isLiked: !r.isLiked,
              likes: r.isLiked ? r.likes - 1 : r.likes + 1,
            }
          : r,
      ),
    );
  };

  const toggleFollow = (id) => {
    setReels((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, isFollowing: !r.isFollowing } : r,
      ),
    );
  };

  const loadMoreReels = useCallback(() => {
    setReels((prev) => [
      ...prev,
      ...DUMMY_REELS.map((r) => ({
        ...r,
        id: `${r.id}-${Date.now()}-${Math.random()}`,
      })),
    ]);
  }, []);

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }, []);

  const viewabilityConfig = { itemVisiblePercentThreshold: 60 };

  return (
    <View style={styles.screen}>
      <FlatList
        data={reels}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <ReelItem
            item={item}
            index={index}
            activeIndex={activeIndex}
            isActive={index === activeIndex}
            isMuted={isMuted}
            toggleLike={toggleLike}
            toggleFollow={toggleFollow}
            onMuteToggle={() => setIsMuted((m) => !m)}
            onShare={() => handleNativeShare(item)}
            onReport={() => setReportModalVisible(true)}
          />
        )}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        onEndReached={loadMoreReels}
        onEndReachedThreshold={0.5}
        // PERFORMANCE OPTIMIZATIONS
        getItemLayout={(_, index) => ({
          length: height,
          offset: height * index,
          index,
        })}
        initialNumToRender={1}
        maxToRenderPerBatch={2}
        windowSize={3}
        updateCellsBatchingPeriod={50}
        removeClippedSubviews
        contentContainerStyle={{ paddingBottom: insets.bottom + 70 }}
      />
      <ReportModal
        visible={reportModalVisible}
        onClose={() => setReportModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#000",
  },
  reelContainer: {
    width,
    height,
    backgroundColor: "#000",
  },
  pauseOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  muteBtn: {
    position: "absolute",
    top: 55,
    right: 16,
    backgroundColor: "rgba(0,0,0,0.45)",
    borderRadius: 20,
    padding: 8,
  },
  sidebar: {
    position: "absolute",
    right: 12,
    bottom: 180,
    alignItems: "center",
    gap: 20,
  },
  sidebarAction: {
    alignItems: "center",
    gap: 4,
  },
  sidebarCount: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.white,
    fontWeight: "600",
  },
  bottomInfo: {
    position: "absolute",
    left: 16,
    right: 70,
    bottom: 150,
    gap: 8,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2,
    borderColor: colors.white,
  },
  username: {
    fontFamily: fonts.rubik,
    fontSize: 15,
    fontWeight: "700",
    color: colors.white,
  },
  followBtn: {
    borderWidth: 1.5,
    borderColor: colors.white,
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  followText: {
    fontFamily: fonts.rubik,
    fontSize: 13,
    fontWeight: "600",
    color: colors.white,
  },
  followingBtn: {
    borderColor: "rgba(255, 255, 255, 0.4)",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  followingText: {
    color: "rgba(255, 255, 255, 0.7)",
  },
  caption: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.white,
    lineHeight: 20,
    flexWrap: "wrap",
  },
  captionWord: {
    color: colors.white,
  },
  hashtag: {
    color: colors.white,
    fontWeight: "800",
  },
  seeMore: {
    color: colors.gray,
    fontWeight: "600",
  },
});
