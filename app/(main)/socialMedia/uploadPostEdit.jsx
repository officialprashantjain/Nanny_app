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
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function UploadPostEditScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [mediaUris, setMediaUris] = useState([]);

  // Clear state when navigating back
  useFocusEffect(
    useCallback(() => {
      return () => {
        setMediaUris([]);
      };
    }, []),
  );

  // Pick media (images only, max 10)
  const pickMedia = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsMultipleSelection: true,
        selectionLimit: 10,
        quality: 1,
      });

      if (!result.canceled) {
        const uris = result.assets.map((asset) => asset.uri);
        setMediaUris(uris);

        // Auto-navigate to details screen immediately after selection
        router.push({
          pathname: "/(main)/socialMedia/uploadPostDetails",
          params: { mediaUris: JSON.stringify(uris) },
        });
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick images");
    }
  };

  // Navigate to details screen with media data
  const handleNext = () => {
    if (mediaUris.length === 0) {
      Alert.alert("Error", "Please select at least one image first");
      return;
    }
    router.push({
      pathname: "/(main)/socialMedia/uploadPostDetails",
      params: { mediaUris: JSON.stringify(mediaUris) },
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header with close button */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            setMediaUris([]);
            router.back();
          }}
          style={styles.headerButton}
        >
          <Ionicons name="close" size={28} color={colors.description} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Post</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Media preview section */}
        <View style={styles.previewSection}>
          {mediaUris.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carouselContainer}
              snapToInterval={330} // 320 width + 10 gap
              snapToAlignment="start"
              decelerationRate="fast"
              disableIntervalMomentum={true}
            >
              {mediaUris.map((uri, index) => (
                <View key={index} style={styles.mediaContainer}>
                  <Image
                    source={{ uri: uri }}
                    style={styles.mediaPreview}
                    resizeMode="contain"
                  />
                </View>
              ))}
            </ScrollView>
          ) : (
            <TouchableOpacity
              style={styles.uploadPlaceholder}
              onPress={pickMedia}
            >
              <Ionicons name="image-outline" size={60} color={colors.primary} />
              <Text style={styles.uploadText}>Tap to select images</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      {/* Bottom navigation with Next button */}
      <View
        style={[
          styles.bottomNav,
          { paddingBottom: Math.max(insets.bottom, 15) },
        ]}
      >
        <View style={styles.editButton} />
        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
          disabled={mediaUris.length === 0}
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
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  headerTitle: {
    fontFamily: fonts.rubik,
    fontSize: 18,
    fontWeight: "600",
    color: colors.description,
  },
  headerButton: {
    padding: 5,
  },
  scrollView: {
    flex: 1,
  },
  previewSection: {
    marginTop: 20,
    width: "100%",
  },
  carouselContainer: {
    paddingHorizontal: 20,
    gap: 10,
  },
  mediaContainer: {
    width: 320, // fixed width for carousel snap
    aspectRatio: 4 / 5, // Typical Instagram post ratio
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  mediaPreview: {
    width: "100%",
    height: "100%",
  },
  uploadPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 20,
    aspectRatio: 4 / 5,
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
    width: 60,
  },
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 0,
  },
  nextButtonText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "700",
    color: colors.white,
    marginRight: 5,
  },
});
