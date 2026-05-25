import React, { useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
} from "react-native";
import { useLocalSearchParams, useRouter, useFocusEffect } from "expo-router";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { useVideoPlayer, VideoView } from "expo-video";
import * as FileSystem from "expo-file-system/legacy";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function UploadReelDetailsScreen() {
  const { mediaUri, mediaType } = useLocalSearchParams();
  const router = useRouter();
  const [caption, setCaption] = useState("");
  const [isSharing, setIsSharing] = useState(false);
  const captionInputRef = useRef(null);
  const insets = useSafeAreaInsets();

  const player = useVideoPlayer(
    mediaType === "video" ? mediaUri : null,
    (player) => {
      if (mediaType === "video") {
        player.loop = true;
        player.play();
      }
    },
  );

  // Pause video when screen loses focus (e.g. navigating to Reels)
  useFocusEffect(
    useCallback(() => {
      return () => {
        if (player && mediaType === "video") {
          try {
            player.pause();
          } catch (e) {
            // Component unmounting natively releases the player occasionally first, skip error.
          }
        }
        setCaption("");
        setIsSharing(false);
      };
    }, [player, mediaType]),
  );

  // Handle hashtag button click - insert # and open keyboard
  const handleHashtagButton = () => {
    setCaption((prev) => prev + "#");
    captionInputRef.current?.focus();
  };

  // Save reel to local system
  const saveReelToLocal = async () => {
    try {
      // Create directory structure if it doesn't exist
      const directory = `${FileSystem.documentDirectory}public/social_media/post/reel`;
      const dirInfo = await FileSystem.getInfoAsync(directory);

      if (!dirInfo.exists) {
        await FileSystem.makeDirectoryAsync(directory, { intermediates: true });
      }

      // Generate timestamp-based filename
      const timestamp = Date.now();
      const fileExtension = mediaType === "video" ? "mp4" : "jpg";
      const filename = `reel_${timestamp}.${fileExtension}`;
      const filePath = `${directory}/${filename}`;

      // Copy file to local directory
      await FileSystem.copyAsync({
        from: mediaUri,
        to: filePath,
      });

      return filePath;
    } catch (error) {
      console.error("Error saving reel:", error);
      throw error;
    }
  };

  // Handle share button click
  const handleShare = async () => {
    // if (!caption.trim()) {
    //   Alert.alert('Error', 'Please add a caption');
    //   return;
    // }

    setIsSharing(true);
    // Pause video immediately so it doesn't bleed into the Reels screen
    if (player && mediaType === "video") {
      try {
        player.pause();
      } catch (e) {
        // Ignore native release conflict
      }
    }
    try {
      // Save reel to local system
      const filePath = await saveReelToLocal();

      Alert.alert(
        "Confirm Share",
        "Are you sure you want to share this reel?",
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "Confirm",
            onPress: () => {
              router.push({
                pathname: "/(main)/socialMedia",
                params: {
                  newReelUri: filePath,
                  newCaption: caption,
                  newMediaType: mediaType,
                },
              });
            },
          },
        ],
        { cancelable: true },
      );
    } catch (error) {
      Alert.alert("Error", "Failed to share reel");
    } finally {
      setIsSharing(false);
    }
  };

  // Handle save as draft
  const handleSaveDraft = async () => {
    setIsSharing(true);
    try {
      // Save reel to local system with draft prefix
      const directory = `${FileSystem.documentDirectory}public/social_media/post/reel/drafts`;
      const dirInfo = await FileSystem.getInfoAsync(directory);

      if (!dirInfo.exists) {
        await FileSystem.makeDirectoryAsync(directory, { intermediates: true });
      }

      const timestamp = Date.now();
      const fileExtension = mediaType === "video" ? "mp4" : "jpg";
      const filename = `draft_${timestamp}.${fileExtension}`;
      const filePath = `${directory}/${filename}`;

      await FileSystem.copyAsync({
        from: mediaUri,
        to: filePath,
      });

      Alert.alert("Success", "Reel saved as draft!");
    } catch (error) {
      Alert.alert("Error", "Failed to save draft");
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        {/* Header with back button */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() =>
              router.navigate("/(main)/socialMedia/uploadReelEdit")
            }
            style={styles.headerButton}
          >
            <Ionicons
              name="chevron-back"
              size={28}
              color={colors.description}
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Back</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* Reel review section */}
          <View style={styles.previewSection}>
            <View style={styles.mediaContainer}>
              {mediaType === "video" ? (
                <VideoView
                  player={player}
                  style={styles.mediaPreview}
                  contentFit="cover"
                  nativeControls={false}
                />
              ) : (
                // eslint-disable-next-line react-native/no-inline-styles
                <Image source={{ uri: mediaUri }} style={styles.mediaPreview} />
              )}
            </View>
          </View>

          {/* Caption and hashtag input section */}
          <View style={styles.captionSection}>
            <TextInput
              ref={captionInputRef}
              placeholder="Write a caption and add hashtags..."
              placeholderTextColor={colors.gray}
              multiline
              style={styles.captionInput}
              value={caption}
              onChangeText={setCaption}
              textAlignVertical="top"
            />

            {/* Hashtag button */}
            <TouchableOpacity
              style={styles.hashtagButton}
              onPress={handleHashtagButton}
            >
              <Text style={styles.hashtagButtonText}># Hashtags</Text>
            </TouchableOpacity>
          </View>

          {/* Additional options section */}
          {/* <View style={styles.optionsSection}>
            <TouchableOpacity style={styles.optionItem}>
              <View style={styles.optionLeft}>
                <Ionicons name="person-outline" size={22} color={colors.description} />
                <Text style={styles.optionText}>Tag people</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.gray} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionItem}>
              <View style={styles.optionLeft}>
                <Ionicons name="location-outline" size={22} color={colors.description} />
                <Text style={styles.optionText}>Add location</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.gray} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionItem}>
              <View style={styles.optionLeft}>
                <Ionicons name="musical-notes-outline" size={22} color={colors.description} />
                <Text style={styles.optionText}>Add music</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.gray} />
            </TouchableOpacity>
          </View> */}
        </ScrollView>

        {/* Bottom buttons - Save as Draft and Share */}
        <View
          style={[
            styles.bottomNav,
            { paddingBottom: Math.max(insets.bottom, 15) },
          ]}
        >
          {/* <TouchableOpacity 
            style={styles.draftButton}
            onPress={handleSaveDraft}
            disabled={isSharing}
          >
            {isSharing ? (
              <ActivityIndicator size="small" color={colors.description} />
            ) : (
              <Text style={styles.draftButtonText}>Save as Draft</Text>
            )}
          </TouchableOpacity> */}

          <TouchableOpacity
            style={styles.shareButton}
            onPress={handleShare}
            disabled={isSharing}
          >
            {isSharing ? (
              <ActivityIndicator size="small" color={colors.white} />
            ) : (
              <Text style={styles.shareButtonText}>Share</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.lightGray,
  },
  headerButton: {
    padding: 5,
  },
  headerTitle: {
    fontFamily: fonts.rubik,
    fontSize: 18,
    fontWeight: "700",
    color: colors.description,
  },
  headerSpacer: {
    width: 38,
  },
  scrollView: {
    flex: 1,
  },
  previewSection: {
    alignItems: "center",
    padding: 20,
    backgroundColor: colors.background,
  },
  mediaContainer: {
    width: 120,
    aspectRatio: 9 / 16,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#000",
  },
  mediaPreview: {
    width: "100%",
    height: "100%",
  },
  captionSection: {
    backgroundColor: colors.white,
    // marginTop: 10,
    margin: 13,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.lightGray,
  },
  captionInput: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    minHeight: 80,
    maxHeight: 150,
  },
  hashtagButton: {
    alignSelf: "flex-start",
    marginTop: 10,
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: colors.lightGray,
    borderRadius: 20,
  },
  hashtagButtonText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    fontWeight: "600",
  },
  optionsSection: {
    margin: 13,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.lightGray,
    backgroundColor: colors.white,
    paddingHorizontal: 20,
  },
  optionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.lightGray,
  },
  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  optionText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: colors.white,
    borderTopWidth: 0.5,
    borderTopColor: colors.lightGray,
  },
  draftButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    marginRight: 10,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 25,
  },
  draftButtonText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "600",
    color: colors.primary,
  },
  shareButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 25,
  },
  shareButtonText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "700",
    color: colors.white,
  },
});
