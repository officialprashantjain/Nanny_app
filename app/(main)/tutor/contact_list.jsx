import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router, useNavigation } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";
import { Ionicons } from "@expo/vector-icons";
import { BackHandler } from "react-native";

const CONTACTS = [
  {
    id: "1",
    name: "Robert Fox",
    subject: "MATHS",
    lastMessage: "I'm working with the... ",
    time: "2m ago",
    online: true,
  },
  {
    id: "2",
    name: "Jane Cooper",
    subject: "MATHS",
    lastMessage: "Hello, I wanted to fix an...",
    time: "5m ago",
    online: false,
  },
  {
    id: "3",
    name: "Esther Howard",
    subject: "MATHS",
    lastMessage: "Hi, I wanted to fix an...",
    time: "10m ago",
    online: true,
  },
  {
    id: "4",
    name: "Jenny Wilson",
    subject: "MATHS",
    lastMessage: "Hi Robert, Can you help...",
    time: "15m ago",
    online: false,
  },
  {
    id: "5",
    name: "Cody Fisher",
    subject: "MATHS",
    lastMessage: "Hi, I wanted to fix an...",
    time: "22m ago",
    online: true,
  },
  {
    id: "6",
    name: "Albert Flores",
    subject: "MATHS",
    lastMessage: "Hi, I wanted to fix an...",
    time: "32m ago",
    online: false,
  },
  {
    id: "7",
    name: "Kathryn Murphy",
    subject: "MATHS",
    lastMessage: "Hi, I wanted to fix an...",
    time: "45m ago",
    online: true,
  },
];

export default function ContactListScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigation = useNavigation();

  React.useEffect(() => {
    const backAction = () => {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace("/(main)/Home");
      }
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.contactItem}
      onPress={() => router.push("/(main)/tutor/messages")}
    >
      <View style={styles.avatarContainer}>
        <View style={styles.avatarPlaceholder}>
          <Image
            source={require("../../../assets/svgs/expert.svg")}
            style={styles.avatarImage}
            contentFit="cover"
          />
        </View>
        {item.online && <View style={styles.onlineBadge} />}
      </View>

      <View style={styles.contactInfo}>
        <View style={styles.nameRow}>
          <Text style={styles.contactName}>{item.name}</Text>
          <Text style={styles.timeText}>{item.time}</Text>
        </View>
        <Text style={styles.subjectText}>{item.subject}</Text>
        <Text style={styles.lastMessage} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.replace("/(main)/Home");
            }
          }}
          style={styles.backBtn}
        >
          <Image
            source={require("../../../assets/svgs/back-arrow.svg")}
            style={styles.backIcon}
            contentFit="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Back</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons
            name="search-outline"
            size={20}
            color={Colors.neutral.medium}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor={Colors.neutral.medium}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <FlatList
        data={CONTACTS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    marginRight: 12,
  },
  backIcon: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    fontFamily: Fonts.regular,
    color: Colors.black,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F6F6",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: Fonts.regular,
    color: Colors.black,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  contactItem: {
    flexDirection: "row",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F6F6",
  },
  avatarContainer: {
    position: "relative",
  },
  avatarPlaceholder: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#EFF1F1",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden", // Ensure the image stays within the border radius
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  onlineBadge: {
    position: "absolute",
    right: 0,
    bottom: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#4CAF50",
    borderWidth: 2,
    borderColor: Colors.white,
  },
  contactInfo: {
    flex: 1,
    marginLeft: 16,
  },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 4,
  },
  contactName: {
    fontSize: 16,
    fontWeight: "700",
    fontFamily: Fonts.regular,
    color: Colors.black,
  },
  timeText: {
    fontSize: 12,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  subjectText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
    marginBottom: 4,
  },
  lastMessage: {
    fontSize: 14,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
});
