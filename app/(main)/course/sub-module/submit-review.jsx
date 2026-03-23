import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Dimensions,
  ScrollView,
  Modal,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";

const { width } = Dimensions.get("window");

export default function SubmitReviewOverlay({ isVisible, onClose }) {
  const insets = useSafeAreaInsets();
  const [selectedStar, setSelectedStar] = useState(3);
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    onClose();
    // Finish the journey by dismissing the 7 screens pushed during the sub-module journey
    // This returns the user to the existing 'submodules' list in the stack
    if (router.canDismiss()) {
      router.dismiss(7);
    } else {
      router.navigate("/(main)/course/sub-module/submodules");
    }
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <Modal
      visible={isVisible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.sheetOverlay}>
        <View style={styles.sheetContent}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* ── Review Question ── */}
            <Text style={styles.reviewQuestion}>
              How would you rate your overall experience on the course Advanced
              Front End Programming Techniques?
            </Text>

            {/* Interactive Stars */}
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((s) => (
                <TouchableOpacity
                  key={s}
                  onPress={() => setSelectedStar(s)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={s <= selectedStar ? "star" : "star-outline"}
                    size={36}
                    color={
                      s <= selectedStar ? Colors.ui.star : Colors.neutral.light
                    }
                  />
                </TouchableOpacity>
              ))}
            </View>

            {/* Comment */}
            <Text style={styles.commentLabel}>Comment</Text>
            <TextInput
              style={styles.commentInput}
              placeholder="e.g. the course demonstrated..."
              placeholderTextColor={Colors.neutral.medium}
              value={comment}
              onChangeText={setComment}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </ScrollView>

          {/* Action Buttons (Fixed at Bottom) */}
          <View
            style={[
              styles.bottomBar,
              { paddingBottom: Math.max(insets.bottom, 24) },
            ]}
          >
            <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
              <Text style={styles.submitBtnText}>Submit Review</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  sheetOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  sheetContent: {
    backgroundColor: Colors.white,
    height: "55%",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: "hidden",
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    flexGrow: 1,
  },

  // Review Card

  reviewQuestion: {
    fontSize: 15,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    lineHeight: 24,
    marginBottom: 24,
    textAlign: "center",
    paddingHorizontal: 10,
  },
  starsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginBottom: 22,
  },
  commentLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    marginBottom: 8,
  },
  commentInput: {
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 13,
    color: Colors.neutral.dark,
    fontFamily: Fonts.regular,
    minHeight: 80,
    textAlignVertical: "top",
    marginBottom: 22,
    backgroundColor: Colors.neutral.offWhite,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  bottomBar: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.lighter,
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    backgroundColor: Colors.white,
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  submitBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: "center",
  },
  submitBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
});
