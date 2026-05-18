import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { CustomImage as Image } from "../../../components/CustomImage";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

export default function RatingsScreen() {
  const router = useRouter();

  const reviews = [
    {
      id: "1",
      user: "Arlene McCoy",
      rating: 4.5,
      text: "Arlene McCoy is an exceptional live tutor. His expertise and patience made learning enjoyable and productive. He provided real-time feedback that greatly enhanced my understanding of complex concepts. Highly recommended!",
      date: "21 Aug 2023",
    },
    {
      id: "2",
      user: "Guy Hawkins",
      subject: "Introduction to Photography and Editing",
      rating: 4.5,
      text: 'The \"Introduction to Photography and Editing\" course was fantastic! It covered everything from basic camera settings to advanced editing techniques. Perfect for beginners and intermediate photographers alike.',
      date: "24 Aug 2023",
    },
    {
      id: "3",
      user: "Arlene McCoy",
      subject: "Artificial Intelligence with Python",
      rating: 4.5,
      text: "Artificial Intelligence with Python is a top-tier course! The instructor breaks down complex AI concepts into easy-to-digest modules, and the hands-on Python projects were invaluable.",
      date: "30 Aug 2023",
    },
  ];

  const ReviewItem = ({ item }) => (
    <View style={styles.reviewCard}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.userName}>{item.user}</Text>
          {item.subject && (
            <Text style={styles.subjectText}>{item.subject}</Text>
          )}
        </View>
        <TouchableOpacity>
          <Image
            source={require("../../../assets/icons/menu.svg")}
            style={styles.moreIcon}
            contentFit="contain"
            tintColor={colors.description}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.ratingRow}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Image
            key={i}
            source={require("../../../assets/icons/review-star.svg")}
            style={[styles.starIcon, i > item.rating && { opacity: 0.3 }]}
          />
        ))}
        <Text style={styles.ratingText}>{item.rating}</Text>
      </View>

      <Text style={styles.reviewText}>{item.text}</Text>
      <Text style={styles.dateText}>{item.date}</Text>
    </View>
  );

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
        <Text style={styles.headerTitle}>Rating & Reviews</Text>
      </View>

      <FlatList
        data={reviews}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ReviewItem item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
    justifyContent: "flex-start",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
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
    textAlign: "left",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  reviewCard: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  userName: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: "700",
    color: colors.description,
  },
  subjectText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.primary,
    fontWeight: "600",
    marginTop: 2,
  },
  moreIcon: {
    width: 20,
    height: 20,
    opacity: 0.5,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  starIcon: {
    width: 14,
    height: 14,
    marginRight: 2,
  },
  ratingText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    marginLeft: 5,
    fontWeight: "500",
  },
  reviewText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    lineHeight: 22,
    opacity: 0.8,
  },
  dateText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    opacity: 0.5,
    marginTop: 15,
    fontWeight: "500",
  },
});
