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
import * as FileSystem from "expo-file-system/legacy";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function UploadPostDetailsScreen() {
  const { mediaUris } = useLocalSearchParams();
  const parsedUris = mediaUris ? JSON.parse(mediaUris) : [];

  const router = useRouter();
  const [caption, setCaption] = useState("");
  const [isSharing, setIsSharing] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const captionInputRef = useRef(null);
  const insets = useSafeAreaInsets();

  // Clear state when navigating away natively and populate images
  useFocusEffect(
    useCallback(() => {
      setSelectedImages(mediaUris ? JSON.parse(mediaUris) : []);
      return () => {
        setCaption("");
        setIsSharing(false);
      };
    }, [mediaUris]),
  );

  const handleRemoveImage = (indexToRemove) => {
    if (selectedImages.length <= 1) {
      Alert.alert("Notice", "You must have at least one image to post.");
      return;
    }
    setSelectedImages((prev) =>
      prev.filter((_, index) => index !== indexToRemove),
    );
  };

  // Handle hashtag button click - insert # and open keyboard
  const handleHashtagButton = () => {
    setCaption((prev) => prev + "#");
    captionInputRef.current?.focus();
  };

  // Handle share button click
  const handleShare = async () => {
    setIsSharing(true);

    // Simulating slight delay for saving, then pass to Feed
    setTimeout(() => {
      setTimeout(() => {
        Alert.alert(
          "Confirm Share",
          "Are you sure you want to share this post?",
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
                    newReelUri: JSON.stringify(selectedImages),
                    newCaption: caption,
                    newMediaType: "image",
                  },
                });
              },
            },
          ],
          { cancelable: true },
        );
      });
      setIsSharing(false);
    }, 500);
  };

  // Handle save as draft
  const handleSaveDraft = async () => {
    setIsSharing(true);
    try {
      // Save image to local system with draft prefix
      const directory = `${FileSystem.documentDirectory}public/social_media/post/image/drafts`;
      const dirInfo = await FileSystem.getInfoAsync(directory);

      if (!dirInfo.exists) {
        await FileSystem.makeDirectoryAsync(directory, { intermediates: true });
      }

      const timestamp = Date.now();
      const filename = `draft_${timestamp}.jpg`;
      const filePath = `${directory}/${filename}`;

      await FileSystem.copyAsync({
        from: parsedUris[0],
        to: filePath,
      });

      Alert.alert("Success", "Post saved as draft!");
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
              router.navigate("/(main)/socialMedia/uploadPostEdit")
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
          {/* Post Photo review section */}
          <View style={styles.previewSection}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carouselContainer}
              snapToInterval={130} // 120 width + 10 gap
              snapToAlignment="start"
              decelerationRate="fast"
              disableIntervalMomentum={true}
            >
              {selectedImages.map((uri, index) => (
                <View key={index} style={styles.mediaContainer}>
                  <Image source={{ uri }} style={styles.mediaPreview} />
                  <TouchableOpacity
                    style={styles.removeImageBtn}
                    onPress={() => handleRemoveImage(index)}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="close" size={16} color={colors.white} />
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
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
    paddingVertical: 20,
    backgroundColor: colors.background,
  },
  carouselContainer: {
    paddingHorizontal: 20,
    gap: 10,
  },
  mediaContainer: {
    width: 120, // matching reel dimensions
    aspectRatio: 9 / 16,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#000",
  },
  mediaPreview: {
    width: "100%",
    height: "100%",
  },
  removeImageBtn: {
    position: "absolute",
    top: 6,
    right: 6,
    backgroundColor: "rgba(0,0,0,0.6)",
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  captionSection: {
    backgroundColor: colors.white,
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
