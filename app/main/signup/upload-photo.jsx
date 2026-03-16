import React from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import AuthHeader from "../../../src/components/ui/auth/AuthHeader";
import AuthTitle from "../../../src/components/ui/auth/AuthTitle";
import AuthButton from "../../../src/components/ui/auth/AuthButton";

const UploadPhoto = () => {
  const [image, setImage] = React.useState(null);

  const requestPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission Required",
        "Sorry, we need camera roll permissions to make this work!",
      );
      return false;
    }
    return true;
  };

  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission Required",
        "Sorry, we need camera permissions to make this work!",
      );
      return false;
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestPermission();
    if (!hasPermission) return;

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) return;

    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const showUploadOptions = () => {
    Alert.alert(
      "Upload Photo",
      "Choose a source",
      [
        { text: "Camera", onPress: takePhoto },
        { text: "Gallery", onPress: pickImage },
        { text: "Cancel", style: "cancel" },
      ],
      { cancelable: true },
    );
  };

  const handleContinue = () => {
    router.push("/main/signup/congrats");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <AuthHeader />
        <View style={styles.content}>
          <AuthTitle
            title="Upload photo"
            description="Upload your profile photo to finish signing up"
          />

          <View style={styles.uploadContainer}>
            <TouchableOpacity
              style={styles.uploadCircle}
              activeOpacity={0.7}
              onPress={showUploadOptions}
            >
              {image ? (
                <Image
                  source={{ uri: image }}
                  style={styles.profileImage}
                  contentFit="cover"
                />
              ) : (
                <View style={styles.iconContainer}>
                  <Image
                    source={require("../../../assets/svgs/camera-up.svg")}
                    style={{ width: 60, height: 60 }}
                    contentFit="contain"
                  />
                </View>
              )}
            </TouchableOpacity>
            <Text style={styles.uploadText}>
              {`Click Circle to\nUpload Your Photo`}
            </Text>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.skipButton}
              onPress={handleContinue}
              activeOpacity={0.7}
            >
              <Text style={styles.skipButtonText}>Skip for now</Text>
            </TouchableOpacity>

            <AuthButton
              title="Continue"
              onPress={handleContinue}
              style={styles.flexButton}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.screen,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 10,
  },
  content: {
    flex: 1,
    marginTop: 20,
  },
  uploadContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 40,
  },
  uploadCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FBFB",
  },
  iconContainer: {
    position: "relative",
  },
  profileImage: {
    width: "100%",
    height: "100%",
    borderRadius: 75,
  },
  overlayArrow: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: "#F9FBFB",
    borderRadius: 8,
  },
  uploadText: {
    marginTop: 20,
    fontSize: 14,
    color: Colors.text.secondary,
    textAlign: "center",
    fontFamily: Fonts.regular,
  },
  buttonRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 20,
  },
  skipButton: {
    flex: 1,
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E6E6E6",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  skipButtonText: {
    color: "#666",
    fontSize: 16,
    fontWeight: "500",
    fontFamily: Fonts.regular,
  },
  flexButton: {
    flex: 1,
  },
});

export default UploadPhoto;
