import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";
import { Fonts } from "../../constants/fonts";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";

const WebinarCard = ({ item }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        {/* Banner image as background */}
        <Image
          source={require("../../../assets/svgs/banner.svg")}
          style={styles.bannerImage}
          contentFit="cover"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 300,
    height: 195,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    marginRight: 14,
    marginBottom: 5, // space for shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  cardContent: {
    flex: 1,
    borderRadius: 16,
    overflow: "hidden",
  },
  bannerImage: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(100, 160, 155, 0.65)",
    padding: 12,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFF",
    lineHeight: 20,
    fontFamily: Fonts.regular,
  },
  hostsRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaRow: {
    flexDirection: "row",
    gap: 10,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  metaText: {
    fontSize: 10,
    color: "#FFF",
    fontFamily: Fonts.regular,
  },
});

export default WebinarCard;
