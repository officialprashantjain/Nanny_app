import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { CustomImage as Image } from "../../../components/CustomImage";
import * as ImagePicker from "expo-image-picker";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";
import { SignUpHeader } from "../../../components/SignUpHeader";
import { CustomButton } from "../../../components/CustomButton";

export default function PhotoScreen() {
  const router = useRouter();
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission Denied",
        "We need access to your gallery to upload a photo.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission Denied",
        "We need access to your camera to take a photo.",
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleUploadPress = () => {
    Alert.alert("Upload Photo", "Select a source", [
      { text: "Camera", onPress: takePhoto },
      { text: "Gallery", onPress: pickImage },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right", "bottom"]}
    >
      <SignUpHeader />

      <View style={styles.content}>
        <View style={styles.topSection}>
          <Text style={styles.title}>Upload photo</Text>
          <Text style={styles.subtitle}>
            A clear photo helps build trust in the community
          </Text>

          <View style={styles.uploadArea}>
            <TouchableOpacity onPress={handleUploadPress}>
              {image ? (
                <Image
                  source={{ uri: image }}
                  style={styles.selectedImageCircle}
                />
              ) : (
                <Image
                  source={require("../../../assets/icons/upload-pic.svg")}
                  style={styles.uploadIcon}
                  contentFit="contain"
                />
              )}
            </TouchableOpacity>
            <Text style={styles.uploadText}>
              {image ? "Change Photo" : "Click circle to\nupload Your Photo"}
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.buttonWrapper}>
            <TouchableOpacity
              style={styles.skipButton}
              onPress={() => router.push("/(auth)/signup/congrats")}
            >
              <Text style={styles.skipText}>Skip for later</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonWrapper}>
            <CustomButton
              title="Continue"
              onPress={() => router.push("/(auth)/signup/congrats")}
              style={{ height: 55, width: "100%" }}
              disabled={!image}
              style={{
                borderRadius: 30,
              }}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 40,
    justifyContent: "space-between",
  },
  topSection: {
    alignItems: "flex-start",
  },
  title: {
    fontFamily: fonts.chocoShake,
    fontSize: 28,
    color: colors.primary,
    textAlign: "left",
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    textAlign: "left",
    marginBottom: 150,
  },
  uploadArea: {
    alignItems: "center",
    gap: 20,
    width: "100%",
  },
  uploadIcon: {
    width: 200,
    height: 200,
  },
  selectedImageCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  uploadText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    textAlign: "center",
    lineHeight: 24,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 60,
    gap: 10,
  },
  skipButton: {
    height: 55,
    justifyContent: "center",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.description,
    borderRadius: 30,
    alignItems: "center",
  },
  skipText: {
    color: colors.description,
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonWrapper: {
    flex: 1,
  },
});
