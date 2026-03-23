import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Colors } from "../../constants/colors";
import { Fonts } from "../../constants/fonts";

const ExpertCard = ({ item, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {/* Avatar */}
      <View style={styles.avatarContainer}>
        <Image
          source={require("../../../assets/svgs/expert.svg")}
          style={styles.avatar}
          contentFit="cover"
        />
      </View>

      {/* Name & Role */}
      <Text style={styles.name} numberOfLines={1}>
        {item.name}
      </Text>
      <Text style={styles.role} numberOfLines={2}>
        {item.role}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 138,
    borderRadius: 14,
    backgroundColor: "#FFF",
    marginRight: 14,
    padding: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#E8F4F1",
    overflow: "hidden",
    marginBottom: 8,
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  name: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1A1A1A",
    textAlign: "center",
    fontFamily: Fonts.regular,
  },
  role: {
    fontSize: 11,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 15,
    marginTop: 3,
    fontFamily: Fonts.regular,
  },
});

export default ExpertCard;
