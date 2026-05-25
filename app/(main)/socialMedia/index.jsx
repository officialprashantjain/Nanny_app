import React, { useState, memo, useCallback, useRef } from "react";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  TouchableWithoutFeedback,
  Share,
} from "react-native";
import { CustomImage as Image } from "../../../components/CustomImage";
import { ReportModal } from "../../../components/ReportModal";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";
import {
  AntDesign,
  Ionicons,
  Feather,
  Entypo,
  FontAwesome,
} from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useVideoPlayer, VideoView } from "expo-video";
import { PROFILE_DUMMY_POSTS } from "./dummyData";

const { width } = Dimensions.get("window");

const DUMMY_POSTS = [
  {
    id: "1",
    user: {
      name: "Dr. Sarah Wilson",
      avatar: require("../../../assets/icons/nanny-image.svg"),
      role: "Pediatrician",
    },
    mediaType: "image",
    mediaUris: [
      require("../../../assets/icons/post3.png"),
      require("../../../assets/icons/post3.png"), // simulating 2 images
    ],
    likes: 124,
    comments: 18,
    shares: 5,
    imageRatio: 1,
    caption:
      "Essential tips for your baby's first month. Remember to keep a consistent sleep schedule! 👶✨",
    time: "2 hours ago",
  },
  {
    id: "2",
    user: {
      name: "Priya Sharma",
      avatar: require("../../../assets/icons/expert-image.svg"),
      role: "Parent",
    },
    mediaType: "video",
    videoUri: require("../../../assets/icons/reel1.mp4"),
    likes: 89,
    comments: 12,
    shares: 3,
    imageRatio: 0.5625, // 9/16 for typical reels
    caption:
      "Finally tried the sensory play activities from the last webinar. The kids loved it! Highly recommend the course.",
    time: "5 hours ago",
  },
  {
    id: "3",
    user: {
      name: "Dr. Sarah Wilson",
      avatar: require("../../../assets/icons/nanny-image.svg"),
      role: "Pediatrician",
    },
    mediaType: "image",
    mediaUris: [require("../../../assets/icons/post3.png")],
    likes: 124,
    comments: 18,
    shares: 5,
    imageRatio: 1,
    caption:
      "Essential tips for your baby's first month. Remember to keep a consistent sleep schedule! 👶✨",
    time: "2 hours ago",
  },
  {
    id: "4",
    user: {
      name: "Priya Sharma",
      avatar: require("../../../assets/icons/expert-image.svg"),
      role: "Parent",
    },
    mediaType: "video",
    videoUri: require("../../../assets/icons/reel4.mp4"),
    likes: 89,
    comments: 12,
    shares: 3,
    imageRatio: 0.5625, // 9/16 for typical reels
    caption:
      "Finally tried the sensory play activities from the last webinar. The kids loved it! Highly recommend the course.",
    time: "5 hours ago",
  },
];

const UploadProgressIndicator = memo(({ uploadData, onComplete }) => {
  const animatedWidth = useSharedValue(0);

  React.useEffect(() => {
    animatedWidth.value = withTiming(100, { duration: 20000 }); // 20 seconds
    const timer = setTimeout(() => {
      onComplete(uploadData);
    }, 20000);
    return () => clearTimeout(timer);
  }, [uploadData, onComplete, animatedWidth]);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${animatedWidth.value}%`,
  }));

  const source = React.useMemo(() => {
    return typeof uploadData.videoUri === "string"
      ? { uri: uploadData.videoUri }
      : uploadData.videoUri;
  }, [uploadData]);

  const player = useVideoPlayer(source, (p) => {
    p.loop = true;
    p.muted = true;
    p.play(); // Auto starts without audio specifically for the tiny UI icon
  });

  return (
    <View style={styles.uploadContainer}>
      <View style={styles.uploadBox}>
        <View style={styles.uploadRow}>
          <View style={styles.uploadPreview}>
            {uploadData.mediaType === "video" ? (
              <VideoView
                player={player}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                nativeControls={false}
              />
            ) : (
              <Image
                source={
                  typeof uploadData.videoUri === "string"
                    ? uploadData.videoUri.startsWith("[")
                      ? { uri: JSON.parse(uploadData.videoUri)[0] }
                      : { uri: uploadData.videoUri }
                    : uploadData.videoUri
                }
                style={StyleSheet.absoluteFill}
                contentFit="cover"
              />
            )}
          </View>
          <Text style={styles.uploadText}>Keep open to finish posting...</Text>
        </View>
        <View style={styles.progressBarBackground}>
          <Animated.View style={[styles.progressBarFill, progressStyle]} />
        </View>
      </View>
    </View>
  );
});

const FeedVideo = memo(
  ({ videoUri, isActive, isPaused, isMuted, videoStyle }) => {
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
    }, [player, isMuted]);

    return (
      <VideoView
        player={player}
        style={videoStyle}
        contentFit="cover"
        nativeControls={false}
      />
    );
  },
);

const ImageCarousel = memo(
  ({ mediaUris, dynamicHeight, onDoubleTap, setAspectRatio }) => {
    const [activeSlide, setActiveSlide] = useState(0);

    const onViewableItemsChanged = useCallback(({ viewableItems }) => {
      if (viewableItems.length > 0) {
        setActiveSlide(viewableItems[0].index);
      }
    }, []);

    const viewabilityConfig = useRef({
      itemVisiblePercentThreshold: 50,
    }).current;

    return (
      <View style={{ width: width, height: dynamicHeight }}>
        <FlatList
          data={mediaUris}
          keyExtractor={(item, idx) => `carousel-${idx}`}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          bounces={false}
          snapToInterval={width}
          snapToAlignment="center"
          decelerationRate="fast"
          disableIntervalMomentum={true}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          renderItem={({ item, index }) => (
            <TouchableWithoutFeedback onPress={onDoubleTap}>
              <Image
                source={typeof item === "string" ? { uri: item } : item}
                style={{ width: width, height: dynamicHeight }}
                contentFit="cover"
                onLoad={(e) => {
                  // This prevents violent screen shaking when multiple images load at once.
                  if (index === 0 && setAspectRatio) {
                    const { width: w, height: h } = e.source;
                    setAspectRatio(w / h);
                  }
                }}
              />
            </TouchableWithoutFeedback>
          )}
        />

        {/* Number Tag overlay (like 1/4) */}
        {mediaUris.length > 1 && (
          <View style={styles.carouselNumberTag}>
            <Text style={styles.carouselNumberText}>
              {activeSlide + 1}/{mediaUris.length}
            </Text>
          </View>
        )}

        {/* Pagination Dots */}
        {mediaUris.length > 1 && (
          <View style={styles.carouselDotsContainer}>
            {mediaUris.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.carouselDot,
                  i === activeSlide && styles.carouselDotActive,
                ]}
              />
            ))}
          </View>
        )}
      </View>
    );
  },
);

const PostItem = memo(
  ({
    item,
    toggleLike,
    isActive,
    isMuted,
    onMuteToggle,
    onShare,
    onReport,
  }) => {
    const scale = useSharedValue(1);
    const [aspectRatio, setAspectRatio] = useState(item.imageRatio || 1);
    const [isPaused, setIsPaused] = useState(false);

    React.useEffect(() => {
      if (isActive) {
        setIsPaused(false);
      }
    }, [isActive]);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handleLike = () => {
      toggleLike(item.id);
      scale.value = withSequence(
        withTiming(1.3, { duration: 300 }),
        withTiming(1, { duration: 300 }),
      );
    };

    const lastTap = useSharedValue(0);

    const onDoubleTap = () => {
      const now = Date.now();
      if (now - lastTap.value < 300) {
        if (!item.isLiked) {
          handleLike();
        }
      }
      lastTap.value = now;
    };

    const handleVideoTap = () => {
     
      setIsPaused((prev) => !prev);
    };

    const dynamicHeight = Math.min(width / aspectRatio, width * 1.5);

    return (
      <View style={styles.postContainer}>
        <View style={styles.postHeader}>
          <View style={styles.userInfo}>
            <Image
              source={item.user.avatar}
              style={styles.avatar}
              contentFit="cover"
            />
            <View>
              <Text style={styles.userName}>{item.user.name}</Text>
              <Text style={styles.userRole}>
                {item.user.role} • {item.time}
              </Text>
            </View>
          </View>
          <View style={styles.topleftContaner}>
            <TouchableOpacity onPress={() => onReport(item)}>
              <Entypo
                name="dots-three-vertical"
                size={20}
                color={colors.description}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ width: width, height: dynamicHeight }}>
          {item.mediaType === "video" ? (
            <>
              <FeedVideo
                videoUri={item.videoUri}
                isActive={isActive}
                isPaused={isPaused}
                isMuted={isMuted}
                videoStyle={[
                  StyleSheet.absoluteFill,
                  { width: width, height: dynamicHeight },
                ]}
              />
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
            </>
          ) : (
            <ImageCarousel
              mediaUris={item.mediaUris || []}
              dynamicHeight={dynamicHeight}
              onDoubleTap={onDoubleTap}
              setAspectRatio={setAspectRatio}
            />
          )}

          {item.mediaType === "video" && (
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
          )}
        </View>

        <View style={styles.actionSection}>
          <View style={styles.mainActions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleLike}
              activeOpacity={0.7}
            >
              <Animated.View style={animatedStyle}>
                <FontAwesome
                  name={item.isLiked ? "heart" : "heart-o"}
                  size={24}
                  color={item.isLiked ? colors.primary : colors.description}
                />
              </Animated.View>
              <Text
                style={[
                  styles.actionText,
                  item.isLiked && { color: colors.primary },
                ]}
              >
                {item.likes}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => onShare(item)}
            >
              <Feather name="send" size={24} color={colors.description} />
              <Text style={styles.actionText}>{item.shares}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.contentSection}>
          <Text style={styles.captionText}>
            <Text style={styles.captionUser}>
              {item.user.name.split(" ")[0]}{" "}
            </Text>
            {item.caption}
          </Text>
        </View>
      </View>
    );
  },
);

export default function SocialMediaFeed() {
  const { newReelUri, newCaption, newMediaType, fromProfile, initialIndex } =
    useLocalSearchParams();
  const router = useRouter();

  const initialPosts =
    fromProfile === "true" ? PROFILE_DUMMY_POSTS : DUMMY_POSTS;
  const [posts, setPosts] = useState(initialPosts);
  const [activeIndex, setActiveIndex] = useState(
    fromProfile === "true" && initialIndex
      ? parseInt(initialIndex, 10) || 0
      : 0,
  );
  const [isMuted, setIsMuted] = useState(false);
  const [isFocused, setIsFocused] = useState(true);
  const [pendingUpload, setPendingUpload] = useState(null);
  const [reportModalVisible, setReportModalVisible] = useState(false);
  const flatListRef = useRef(null);

  const handleNativeShare = async (item) => {
    try {
      const dummyPostUrl =
        "https://heyshishu.com/app/post/" + (item?.id || "share");
      const message = `Check out this amazing post on HeyShishu! ${dummyPostUrl}`;
      await Share.share({
        message: message,
        url: dummyPostUrl,
        title: "HeyShishu Post",
      });
    } catch (error) {
      console.log(error.message);
    }
  };
  const hasScrolled = useRef(false);

  React.useEffect(() => {
    if (fromProfile === "true") {
      setPosts(PROFILE_DUMMY_POSTS);
    } else {
      setPosts(DUMMY_POSTS);
      hasScrolled.current = false;
    }
  }, [fromProfile]);

  React.useEffect(() => {
    if (
      fromProfile === "true" &&
      initialIndex &&
      !hasScrolled.current &&
      flatListRef.current
    ) {
      const idx = parseInt(initialIndex, 10);
      if (!isNaN(idx) && idx >= 0 && idx < posts.length) {
        setTimeout(() => {
          flatListRef.current?.scrollToIndex({ index: idx, animated: false });
          hasScrolled.current = true;
        }, 100);
      }
    }
  }, [fromProfile, initialIndex, posts.length]);

  React.useEffect(() => {
    if (newReelUri && !posts.some((p) => p.videoUri === newReelUri)) {
      setPendingUpload({
        videoUri: newReelUri,
        caption: newCaption || "",
        mediaType: newMediaType || "video",
      });

      // Auto-scroll to top so the user always sees the new upload progress bar
      setTimeout(() => {
        flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
      }, 100);
    }
  }, [newReelUri, newCaption, newMediaType]);

  const handleUploadComplete = useCallback((uploadData) => {
    let parsedUris = [];
    if (uploadData.mediaType === "image") {
      if (
        typeof uploadData.videoUri === "string" &&
        uploadData.videoUri.startsWith("[")
      ) {
        parsedUris = JSON.parse(uploadData.videoUri); // new post array logic
      } else {
        parsedUris = [uploadData.videoUri]; // fallback single URL/asset
      }
    }

    const newPost = {
      id: `local-${Date.now()}`,
      user: {
        name: "Me",
        avatar: require("../../../assets/icons/nanny-image.svg"),
        role: "Parent",
      },
      mediaType: uploadData.mediaType,
      videoUri:
        uploadData.mediaType === "video" ? uploadData.videoUri : undefined,
      mediaUris: uploadData.mediaType === "image" ? parsedUris : undefined,
      likes: 0,
      comments: 0,
      shares: 0,
      imageRatio: 0.5625, // Fallback width/height ratio
      caption: uploadData.caption,
      time: "Just now",
    };
    setPosts((prev) => [newPost, ...prev]);
    setPendingUpload(null);
  }, []);

  useFocusEffect(
    useCallback(() => {
      setIsFocused(true);
      return () => setIsFocused(false);
    }, []),
  );

  const toggleLike = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          };
        }
        return post;
      }),
    );
  };

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }, []);

  const viewabilityConfig = { itemVisiblePercentThreshold: 60 };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        {fromProfile === "true" ? (
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TouchableOpacity
              onPress={() => {
                router.setParams({ fromProfile: "", initialIndex: "" });
                router.navigate("/socialMedia/profile");
              }}
              style={{ marginRight: 15 }}
            >
              <Ionicons name="arrow-back" size={28} color={colors.primary} />
            </TouchableOpacity>
            <Text
              style={[
                styles.headerTitle,
                { fontFamily: fonts.rubik, fontSize: 20, fontWeight: "bold" },
              ]}
            >
              Posts
            </Text>
          </View>
        ) : (
          <Text style={styles.headerTitle}>ParentHub</Text>
        )}
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIconButton}></TouchableOpacity>
          <TouchableOpacity style={styles.headerIconButton}>
            <Ionicons
              name="notifications-outline"
              size={24}
              color={colors.primary}
            />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={posts}
        ListHeaderComponent={
          pendingUpload ? (
            <UploadProgressIndicator
              uploadData={pendingUpload}
              onComplete={handleUploadComplete}
            />
          ) : null
        }
        renderItem={({ item, index }) => (
          <PostItem
            item={item}
            toggleLike={toggleLike}
            isActive={isFocused && activeIndex === index}
            isMuted={isMuted}
            onMuteToggle={() => setIsMuted((m) => !m)}
            onShare={() => handleNativeShare(item)}
            onReport={(post) => setReportModalVisible(true)}
          />
        )}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.feedList}
        removeClippedSubviews={true}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={10}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        onScrollToIndexFailed={(info) => {
          const wait = new Promise((resolve) => setTimeout(resolve, 500));
          wait.then(() => {
            flatListRef.current?.scrollToIndex({
              index: info.index,
              animated: true,
            });
          });
        }}
      />
      <ReportModal
        visible={reportModalVisible}
        onClose={() => setReportModalVisible(false)}
      />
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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: colors.background,
  },
  topleftContaner: {
    gap: 20,
    flexDirection: "row",
  },
  headerTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 28,
    color: colors.primary,
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerIconButton: {
    marginLeft: 20,
  },
  uploadContainer: {
    padding: 15,
  },
  uploadBox: {
    backgroundColor: colors.description,
    borderRadius: 12,
    padding: 15,
  },
  uploadRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  uploadPreview: {
    width: 40,
    height: 55,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#000",
    marginRight: 15,
  },
  uploadText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: "#E0E0E0",
    flex: 1,
    fontWeight: "500",
  },
  progressBarBackground: {
    height: 3,
    backgroundColor: "#333",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  feedList: {
    paddingBottom: 80,
  },
  postContainer: {
    backgroundColor: colors.backgroundColor,
    marginBottom: 15,
    paddingBottom: 15,
  },
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  userName: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "700",
    color: colors.description,
  },
  userRole: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
  },
  actionSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  mainActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionButton: {
    marginRight: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  actionText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    marginLeft: 5,
    fontWeight: "500",
  },
  contentSection: {
    paddingHorizontal: 12,
  },
  captionText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 20,
  },
  captionUser: {
    fontWeight: "bold",
  },
  pauseOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  muteBtn: {
    position: "absolute",
    bottom: 15,
    right: 15,
    backgroundColor: "rgba(0,0,0,0.45)",
    borderRadius: 20,
    padding: 8,
  },
  carouselNumberTag: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  carouselNumberText: {
    color: colors.white,
    fontFamily: fonts.rubik,
    fontSize: 12,
    fontWeight: "600",
  },
  carouselDotsContainer: {
    position: "absolute",
    bottom: -20,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
  carouselDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.gray,
  },
  carouselDotActive: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: colors.primary,
  },
});
