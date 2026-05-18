import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

const { height } = Dimensions.get("window");
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function ReflectionScreen() {
  const router = useRouter();
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");

  const nextModules = [
    "Emotion Regulation",
    "Social Communication",
    "Problem Solving",
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Image
            source={require("../../../assets/icons/left-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Playing Course</Text>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressBar, { width: "100%" }]} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.mainTitle}>Reflection & Next Steps</Text>
        <Text style={styles.subtitle}>
          Let's address some common misconceptions about this skill:
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Take a moment to reflect:</Text>
          <View style={styles.bulletItem}>
            <Image
              source={require("../../../assets/icons/start-arrow.svg")}
              style={styles.bulletIcon}
              contentFit="contain"
            />
            <Text style={styles.bulletText}>
              What's one thing you've noticed they've learned well?
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Image
              source={require("../../../assets/icons/start-arrow.svg")}
              style={styles.bulletIcon}
              contentFit="contain"
            />
            <Text style={styles.bulletText}>
              How might you adapt this target with your child?
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Image
              source={require("../../../assets/icons/start-arrow.svg")}
              style={styles.bulletIcon}
              contentFit="contain"
            />
            <Text style={styles.bulletText}>
              What's a new interaction you'd like to try?
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Image
              source={require("../../../assets/icons/start-arrow.svg")}
              style={styles.bulletIcon}
              contentFit="contain"
            />
            <Text style={styles.bulletText}>
              Are there any interactions you're most excited about?
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Image
              source={require("../../../assets/icons/start-arrow.svg")}
              style={styles.bulletIcon}
              contentFit="contain"
            />
            <Text style={styles.bulletText}>
              How might you playfully adapt this?
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suggested Next Modules</Text>
          {nextModules.map((module, index) => (
            <TouchableOpacity key={index} style={styles.moduleCard}>
              <Text style={styles.moduleCardText}>{module}</Text>
              <Image
                source={require("../../../assets/icons/arrow-black.svg")}
                style={styles.moduleCardArrow}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.prevButton}
          onPress={() => router.back()}
        >
          <Text style={styles.prevText}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => setIsReviewOpen(true)}
        >
          <Text style={styles.nextText}>Finish Module</Text>
        </TouchableOpacity>
      </View>

      {/* Review Modal Overlay */}
      <Modal
        visible={isReviewOpen}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsReviewOpen(false)}
        statusBarTranslucent={true}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.overlayBackdrop}
        >
          <TouchableOpacity
            style={styles.backdropPressable}
            activeOpacity={1}
            onPress={() => setIsReviewOpen(false)}
          />
          <View style={styles.bottomSheet}>
            <View style={styles.bottomSheetIndicator} />

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.bottomSheetScroll}
            >
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Rate Module</Text>
              </View>

              <Text style={styles.modalSubtitle}>
                How would you rate your overall experience on the course
                Advanced Front-End Programming Techniques?
              </Text>

              <View style={styles.starsContainer}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <TouchableOpacity key={star} onPress={() => setRating(star)}>
                    <Image
                      source={require("../../../assets/icons/review-star.svg")}
                      style={styles.starIcon}
                      tintColor={rating >= star ? "#F59E0B" : "#E5E7EB"}
                    />
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Review It</Text>
              <TextInput
                style={styles.textInput}
                placeholder="e.g. The module content was great..."
                placeholderTextColor="#9CA3AF"
                multiline={true}
                numberOfLines={4}
                value={reviewText}
                onChangeText={setReviewText}
                textAlignVertical="top"
              />

              <View style={styles.modalFooter}>
                <TouchableOpacity
                  style={styles.notNowBtn}
                  onPress={() => {
                    setIsReviewOpen(false);
                    router.push("/(main)/course");
                  }}
                >
                  <Text style={styles.notNowText}>Previous</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.submitBtn}
                  onPress={() => {
                    setIsReviewOpen(false);
                    router.push("/(main)/course");
                  }}
                >
                  <Text style={styles.submitBtnText}>Submit Review</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    padding: 5,
    marginRight: 10,
    justifyContent: "center",
  },
  backIcon: {
    width: 14,
    height: 14,
    tintColor: colors.description,
  },
  headerTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    fontWeight: "bold",
    color: colors.description,
    flex: 1,
  },
  progressContainer: {
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  progressTrack: {
    height: 6,
    backgroundColor: "#F0F4F4",
    borderRadius: 3,
  },
  progressBar: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  scrollContent: {
    padding: 25,
    paddingBottom: 160,
  },
  mainTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 26,
    color: colors.description,
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 22,
    opacity: 0.6,
    marginBottom: 30,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "700",
    color: colors.description,
    marginBottom: 15,
  },
  bulletItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 15,
    paddingRight: 20,
  },
  bulletIcon: {
    width: 20,
    height: 20,
    tintColor: colors.primary,
    gap: 10,
    marginRight: 10,
  },
  bulletText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 22,
    opacity: 0.8,
  },
  moduleCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.background,
    padding: 18,
    borderRadius: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  moduleCardText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "700",
    color: colors.description,
  },
  moduleCardArrow: {
    width: 15,
    height: 15,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: colors.background,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  prevButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.description,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginRight: 10,
    marginBottom: 60,
    backgroundColor: colors.background,
  },
  prevText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.description,
    opacity: 0.5,
    fontWeight: "bold",
  },
  nextButton: {
    flex: 1,
    backgroundColor: colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginLeft: 10,
    marginBottom: 60,
  },
  nextText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
  overlayBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  backdropPressable: {
    ...StyleSheet.absoluteFillObject,
  },
  bottomSheet: {
    width: "100%",
    backgroundColor: colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    paddingTop: 15,
    minHeight: height * 0.45,
  },
  bottomSheetIndicator: {
    width: 40,
    height: 4,
    backgroundColor: "#E5E7EB",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 20,
  },
  bottomSheetScroll: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  modalTitle: {
    fontFamily: fonts.chocoShake,
    fontSize: 22,
    color: colors.description,
  },
  modalSubtitle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    opacity: 0.6,
    marginBottom: 20,
    lineHeight: 20,
  },
  starsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 25,
    gap: 15,
  },
  starIcon: {
    width: 32,
    height: 32,
  },
  inputLabel: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    fontWeight: "700",
    color: colors.description,
    marginBottom: 10,
  },
  textInput: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 15,
    padding: 15,
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    height: 100,
    marginBottom: 25,
  },
  modalFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 20,
  },
  notNowBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.description,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginRight: 10,
  },
  notNowText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.description,
    fontWeight: "bold",
    opacity: 0.5,
  },
  submitBtn: {
    flex: 1,
    backgroundColor: colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginLeft: 10,
  },
  submitBtnText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.white,
    fontWeight: "bold",
  },
});
