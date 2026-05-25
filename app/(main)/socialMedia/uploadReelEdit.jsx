import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { useVideoPlayer, VideoView } from "expo-video";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function UploadReelEditScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [mediaUri, setMediaUri] = useState(null);
  const [mediaType, setMediaType] = useState(null); // 'video' or 'image'
  const player = useVideoPlayer(mediaUri, (player) => {
    if (mediaType === "video") {
      player.loop = true;
      player.play();
    }
  });

  // Pause video when navigating away to uploadReelDetails or back
  useFocusEffect(
    useCallback(() => {
      return () => {
        if (player && mediaType === "video") {
          try {
            player.pause();
          } catch (e) {
            // Native lifecycle race condition: player sometimes releases first.
          }
        }
        // Force the screen to be empty/null when returning back later
        setMediaUri(null);
        setMediaType(null);
      };
    }, [player, mediaType]),
  );

  // Pick media (both video and image)
  const pickMedia = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["videos", "images"],
        allowsEditing: true,
        aspect: [9, 16],
        quality: 1,
      });

      if (!result.canceled) {
        const asset = result.assets[0];
        const type = asset.type === "video" ? "video" : "image";
        setMediaUri(asset.uri);
        setMediaType(type);

        // Auto-navigate to details screen immediately after selection
        router.push({
          pathname: "/(main)/socialMedia/uploadReelDetails",
          params: { mediaUri: asset.uri, mediaType: type },
        });
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick media");
    }
  };

  // Navigate to details screen with media data
  const handleNext = () => {
    if (!mediaUri) {
      Alert.alert("Error", "Please select a video or image first");
      return;
    }
    router.push({
      pathname: "/(main)/socialMedia/uploadReelDetails",
      params: { mediaUri, mediaType },
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header with close button */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            setMediaUri(null);
            setMediaType(null);
            router.back();
          }}
          style={styles.headerButton}
        >
          <Ionicons name="close" size={28} color={colors.description} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Media preview section */}
        <View style={styles.previewSection}>
          {mediaUri ? (
            mediaType === "video" ? (
              <View style={styles.mediaContainer}>
                <VideoView
                  player={player}
                  style={styles.mediaPreview}
                  contentFit="cover"
                  nativeControls={false}
                />
              </View>
            ) : (
              <View style={styles.mediaContainer}>
                <Image source={{ uri: mediaUri }} style={styles.mediaPreview} />
              </View>
            )
          ) : (
            <TouchableOpacity
              style={styles.uploadPlaceholder}
              onPress={pickMedia}
            >
              <Ionicons name="add-circle" size={60} color={colors.primary} />
              <Text style={styles.uploadText}>
                Tap to select video or image
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* <View style={styles.toolsSection}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.toolsScrollContent}
          >
            <TouchableOpacity style={styles.toolItem} disabled={!mediaUri}>
              <View style={styles.toolIcon}>
                <Ionicons name="text" size={24} color={mediaUri ? colors.description : colors.gray} />
              </View>
              <Text style={styles.toolLabel}>Text</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.toolItem} disabled={!mediaUri}>
              <View style={styles.toolIcon}>
                <Ionicons name="musical-notes" size={24} color={mediaUri ? colors.description : colors.gray} />
              </View>
              <Text style={styles.toolLabel}>Music</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.toolItem} disabled={!mediaUri}>
              <View style={styles.toolIcon}>
                <Ionicons name="happy-outline" size={24} color={mediaUri ? colors.description : colors.gray} />
              </View>
              <Text style={styles.toolLabel}>Stickers</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.toolItem} disabled={!mediaUri}>
              <View style={styles.toolIcon}>
                <Ionicons name="sparkles" size={24} color={mediaUri ? colors.description : colors.gray} />
              </View>
              <Text style={styles.toolLabel}>Effects</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.toolItem} disabled={!mediaUri}>
              <View style={styles.toolIcon}>
                <Ionicons name="add-circle-outline" size={24} color={mediaUri ? colors.description : colors.gray} />
              </View>
              <Text style={styles.toolLabel}>Add clips</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.toolItem} disabled={!mediaUri}>
              <View style={styles.toolIcon}>
                <Ionicons name="chatbubble-outline" size={24} color={mediaUri ? colors.description : colors.gray} />
              </View>
              <Text style={styles.toolLabel}>Captions</Text>
            </TouchableOpacity>
          </ScrollView>
        </View> */}
      </ScrollView>

      {/* Bottom navigation with Edit video and Next buttons */}
      <View
        style={[
          styles.bottomNav,
          { paddingBottom: Math.max(insets.bottom, 15) },
        ]}
      >
        <TouchableOpacity style={styles.editButton} disabled={!mediaUri}>
          {/* <Text style={styles.editButtonText}>Edit video</Text> */}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
          disabled={!mediaUri}
        >
          <Text style={styles.nextButtonText}>Next</Text>
          <Ionicons name="arrow-forward" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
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
  },
  headerButton: {
    padding: 5,
  },
  scrollView: {
    flex: 1,
  },
  previewSection: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 400,
    paddingHorizontal: 55,
  },
  mediaContainer: {
    width: "100%",
    aspectRatio: 9 / 16,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#000",
  },
  mediaPreview: {
    width: "100%",
    height: "100%",
  },
  uploadPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    aspectRatio: 9 / 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: "dashed",
    backgroundColor: colors.white,
  },
  uploadText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.primary,
    marginTop: 10,
  },
  toolsSection: {
    marginTop: 20,
    paddingHorizontal: 15,
  },
  toolsScrollContent: {
    paddingHorizontal: 5,
  },
  toolItem: {
    alignItems: "center",
    marginRight: 25,
  },
  toolIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  toolLabel: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    marginTop: 8,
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
  editButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  editButtonText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
  },
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    marginBottom: 10,
  },
  nextButtonText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "700",
    color: colors.white,
    marginRight: 5,
  },
});
