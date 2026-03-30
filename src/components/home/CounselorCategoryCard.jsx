import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Colors } from "../../constants/colors";
import { Fonts } from "../../constants/fonts";

const CounselorCategoryCard = ({ item, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* {console.log(item)} */}
      <View style={styles.iconContainer}>
        {item?.icon ? (
          <Image
            source={{ uri: process.env.EXPO_PUBLIC_S3_BASE_URL + item.icon }}
            style={styles.icon}
            contentFit="cover"
          />
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {item?.name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginRight: 20,
    width: 72,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.background.tagBackground,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: Colors.background.tagBackground,
  },
  icon: {
    width: "50%",
    height: "50%",
  },
  placeholder: {
    width: "100%",
    height: "100%",
    backgroundColor: Colors.primary,
  },
  title: {
    fontSize: 13,
    fontFamily: Fonts.medium,
    color: Colors.neutral.dark,
    textAlign: "center",
    marginTop: 4,
  },
});

export default CounselorCategoryCard;
