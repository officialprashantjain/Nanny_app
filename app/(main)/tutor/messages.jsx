import React, { useState, useRef } from "react";
import * as DocumentPicker from "expo-document-picker";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router, useNavigation } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";
import { CommonActions } from "@react-navigation/native";

export default function MessagesScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [message, setMessage] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const scrollViewRef = useRef(null);

  const EMOJIS = [
    "😀",
    "😂",
    "🥰",
    "😍",
    "😊",
    "😎",
    "🤔",
    "🙄",
    "🤩",
    "😭",
    "🙏",
    "👍",
    "👎",
    "👏",
    "🙌",
    "🔥",
    "💯",
    "✨",
    "⭐",
    "🎉",
    "❤️",
    "💔",
    "💕",
    "🤯",
    "🥳",
    "😇",
    "🤫",
    "🤗",
    "🤭",
    "🧐",
  ];

  const [messagesList, setMessagesList] = useState([
    {
      id: "1",
      text: "Hello, Shishu! Which point are you finding difficult?",
      time: "Saturday, 04:10 pm",
      sender: "tutor",
    },
    {
      id: "2",
      text: "We can learn about the current session. I'm calling for a quick analysis, but for that you need to start the session.",
      time: "Saturday, 04:15 pm",
      sender: "tutor",
    },
    {
      id: "3",
      text: "Okay, Robert! That makes sense. I'll start the session now. How will I start the session?",
      time: "Saturday, 05:30 pm",
      sender: "user",
    },
  ]);

  const handleSendText = () => {
    if (message.trim()) {
      const newMsg = {
        id: Date.now().toString(),
        text: message.trim(),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        sender: "user",
      };
      setMessagesList((prev) => [...prev, newMsg]);
      setMessage("");
    }
  };

  const handleEmojiPress = () => {
    setShowEmojiPicker((prev) => !prev);
  };

  const handleAttachPress = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        const isImage =
          file.mimeType?.startsWith("image/") ||
          file.name.match(/\.(jpeg|jpg|gif|png)$/i);

        const newMsg = {
          id: Date.now().toString(),
          text: isImage ? "" : file.name,
          image: isImage ? file.uri : null,
          document: !isImage ? file.uri : null,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          sender: "user",
        };
        setMessagesList((prev) => [...prev, newMsg]);
      }
    } catch (err) {
      console.log("Error picking document", err);
    }
  };

  const handleMicPress = () => {
    const newMsg = {
      id: Date.now().toString(),
      audio: true,
      text: "Audio message (0:05)",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      sender: "user",
    };
    setMessagesList((prev) => [...prev, newMsg]);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {/* Top Navigation */}
        <View style={styles.topNav}>
          <TouchableOpacity
            onPress={() =>
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: "(main)/tutor/contact_list" }],
                }),
              )
            }
            style={styles.backBtnRow}
          >
            <Image
              source={require("../../../assets/svgs/back-arrow.svg")}
              style={styles.backIcon}
              contentFit="contain"
            />
            <Text style={styles.navTitle}>Robert Fox</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <TouchableOpacity
            style={styles.tutorHeaderInfo}
            onPress={() => router.push("/(main)/tutor/session_request")}
          >
            <View style={styles.avatarMiniPlaceholder}>
              <Image
                source={require("../../../assets/svgs/expert.svg")}
                style={styles.avatarImage}
                contentFit="cover"
              />
              <View style={styles.onlineDot} />
            </View>
            <View>
              <Text style={styles.headerName}>Robert Fox</Text>
              <Text style={styles.headerStatus}>MATHS | Online</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => router.push("/(main)/tutor/video_call")}
            >
              <Image
                source={require("../../../assets/svgs/audio_call.svg")}
                style={styles.audioIcon}
                contentFit="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => router.push("/(main)/tutor/video_call")}
            >
              <Image
                source={require("../../../assets/svgs/video_call.svg")}
                style={styles.callIcon}
                contentFit="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Chat Body */}
        <ScrollView
          ref={scrollViewRef}
          onContentSizeChange={() =>
            scrollViewRef.current?.scrollToEnd({ animated: true })
          }
          style={styles.chatBody}
          contentContainerStyle={styles.chatContent}
          showsVerticalScrollIndicator={false}
        >
          {messagesList.map((msg) => (
            <View
              key={msg.id}
              style={[
                styles.messageContainer,
                msg.sender === "user"
                  ? styles.userContainer
                  : styles.tutorContainer,
              ]}
            >
              <View
                style={[
                  styles.bubble,
                  msg.sender === "user"
                    ? styles.userBubble
                    : styles.tutorBubble,
                ]}
              >
                {msg.image && (
                  <Image
                    source={{ uri: msg.image }}
                    style={{
                      width: 150,
                      height: 150,
                      borderRadius: 8,
                      marginBottom: msg.text ? 8 : 0,
                    }}
                    contentFit="cover"
                  />
                )}
                {msg.audio && (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <Ionicons
                      name="mic"
                      size={20}
                      color={
                        msg.sender === "user" ? Colors.white : Colors.black
                      }
                    />
                    <Text
                      style={[
                        styles.messageText,
                        msg.sender === "user"
                          ? styles.userText
                          : styles.tutorText,
                      ]}
                    >
                      {msg.text}
                    </Text>
                  </View>
                )}
                {msg.document && !msg.audio && (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <Ionicons
                      name="document-text"
                      size={20}
                      color={
                        msg.sender === "user" ? Colors.white : Colors.black
                      }
                    />
                    <Text
                      style={[
                        styles.messageText,
                        msg.sender === "user"
                          ? styles.userText
                          : styles.tutorText,
                      ]}
                    >
                      {msg.text}
                    </Text>
                  </View>
                )}
                {!msg.audio && !msg.document && msg.text ? (
                  <Text
                    style={[
                      styles.messageText,
                      msg.sender === "user"
                        ? styles.userText
                        : styles.tutorText,
                    ]}
                  >
                    {msg.text}
                  </Text>
                ) : null}
              </View>
              <Text style={styles.messageTime}>{msg.time}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Input Area */}
        <View
          style={[
            styles.inputArea,
            { paddingBottom: Math.max(insets.bottom, 12) },
          ]}
        >
          <TouchableOpacity style={styles.circleBtn} onPress={handleEmojiPress}>
            <Ionicons
              name="happy-outline"
              size={24}
              color={Colors.neutral.medium}
            />
          </TouchableOpacity>
          <View style={styles.textInputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Write your message..."
              placeholderTextColor={Colors.neutral.medium}
              value={message}
              onChangeText={setMessage}
              multiline
            />
            <TouchableOpacity
              style={styles.attachmentBtn}
              onPress={handleAttachPress}
            >
              <Ionicons name="attach" size={24} color={Colors.neutral.medium} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={[
              styles.sendBtn,
              { backgroundColor: message ? Colors.primary : "#F5F6F6" },
            ]}
            onPress={message ? handleSendText : handleMicPress}
          >
            <Ionicons
              name={message ? "send" : "mic-outline"}
              size={24}
              color={message ? Colors.white : Colors.neutral.medium}
            />
          </TouchableOpacity>
        </View>

        {/* Emoji Selector */}
        {showEmojiPicker && (
          <View style={styles.emojiPickerContainer}>
            <ScrollView
              horizontal={false}
              showsVerticalScrollIndicator={true}
              contentContainerStyle={styles.emojiGrid}
            >
              {EMOJIS.map((emoji, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.emojiWrapper}
                  onPress={() => setMessage((prev) => prev + emoji)}
                >
                  <Text style={styles.emojiText}>{emoji}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  topNav: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtnRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  backIcon: {
    width: 20,
    height: 20,
  },
  navTitle: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: Fonts.regular,
    color: Colors.black,
    marginLeft: 8,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border?.light || "#EAEAEA",
  },
  tutorHeaderInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
  },
  avatarMiniPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#EFF1F1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    position: "relative",
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  onlineDot: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4CAF50",
    borderWidth: 1.5,
    borderColor: Colors.white,
  },
  headerName: {
    fontSize: 16,
    fontWeight: "700",
    fontFamily: Fonts.regular,
    color: Colors.black,
  },
  headerStatus: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  headerActions: {
    flexDirection: "row",
    gap: 12,
  },
  actionBtn: {
    padding: 4,
  },
  callIcon: {
    width: 24,
    height: 24,
  },
  audioIcon: {
    width: 20,
    height: 20,
  },
  chatBody: {
    flex: 1,
  },
  chatContent: {
    padding: 20,
    paddingBottom: 40,
  },
  messageContainer: {
    marginBottom: 24,
    maxWidth: "85%",
  },
  tutorContainer: {
    alignSelf: "flex-start",
  },
  userContainer: {
    alignSelf: "flex-end",
  },
  bubble: {
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  tutorBubble: {
    backgroundColor: "#F5F6F6",
    borderBottomLeftRadius: 4,
  },
  userBubble: {
    backgroundColor: "#5D7B7B",
    borderBottomRightRadius: 4,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: Fonts.regular,
  },
  tutorText: {
    color: Colors.black,
  },
  userText: {
    color: Colors.white,
  },
  messageTime: {
    fontSize: 10,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
    marginTop: 6,
    marginHorizontal: 4,
  },
  inputArea: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#F5F6F6",
    gap: 12,
  },
  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F5F6F6",
    justifyContent: "center",
    alignItems: "center",
  },
  textInputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F6F6",
    borderRadius: 22,
    paddingHorizontal: 16,
    minHeight: 44,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontFamily: Fonts.regular,
    color: Colors.black,
    paddingVertical: 8,
  },
  attachmentBtn: {
    padding: 4,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  emojiPickerContainer: {
    height: 200,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: "#F5F6F6",
  },
  emojiGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 10,
    justifyContent: "space-between",
  },
  emojiWrapper: {
    width: "14%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  emojiText: {
    fontSize: 24,
    color: Colors.black,
  },
});
