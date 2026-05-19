import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../../constants/color";
import { fonts } from "../../../../constants/font";

export default function FilterResultScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const tutors = [
    {
      id: "1",
      name: "Eleanor Pena",
      role: "Mathematics Tutor",
      exp: "5+ Years Exp.",
      rating: "4.9",
      price: "$25/hr",
    },
    {
      id: "2",
      name: "Cody Fisher",
      role: "Science Expert",
      exp: "3 Years Exp.",
      rating: "4.8",
      price: "$20/hr",
    },
    {
      id: "3",
      name: "Bessie Cooper",
      role: "Art & Craft",
      exp: "4 Years Exp.",
      rating: "4.7",
      price: "$22/hr",
    },
    {
      id: "4",
      name: "Guy Hawkins",
      role: "Music Teacher",
      exp: "6 Years Exp.",
      rating: "5.0",
      price: "$30/hr",
    },
    {
      id: "5",
      name: "Zander Bale",
      role: "English Tutor",
      exp: "2 Years Exp.",
      rating: "4.5",
      price: "$18/hr",
    },
  ];

  const filteredTutors = tutors.filter(
    (tutor) =>
      tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tutor.role.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 15 }}>
          <TouchableOpacity onPress={() => router.back()}>
            <Image
              source={require("../../../../assets/icons/left-arrow.svg")}
              style={styles.backIcon}
              contentFit="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Filtered Results</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Image
            source={require("../../../../assets/icons/search.svg")}
            style={styles.searchIcon}
            contentFit="contain"
          />
          <TextInput
            placeholder="Search tutors..."
            style={styles.searchInput}
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => router.push("/(main)/home/filter")}
          >
            <Image
              source={require("../../../../assets/icons/filter.svg")}
              style={styles.filterIcon}
              contentFit="contain"
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {filteredTutors.map((tutor) => (
          <View key={tutor.id} style={styles.tutorCard}>
            <View style={styles.tutorInfo}>
              <View style={styles.imagePlaceholder}>
                <Image
                  source={require("../../../../assets/icons/expert-image.svg")}
                  style={styles.tutorImage}
                  contentFit="cover"
                />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.tutorName}>{tutor.name}</Text>
                <Text style={styles.tutorRole}>{tutor.role}</Text>
                <View style={styles.tagRow}>
                  <View style={styles.tag}>
                    <Text style={styles.tagText}>{tutor.exp}</Text>
                  </View>
                  <View style={styles.tag}>
                    <Text style={styles.tagText}>Rating: {tutor.rating}</Text>
                  </View>
                </View>
              </View>
            </View>
            <View style={styles.priceAction}>
              <Text style={styles.price}>{tutor.price}</Text>
              <TouchableOpacity style={styles.bookButton}>
                <Text style={styles.bookText}>Book</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
        <View style={{ height: 100 }} />
      </ScrollView>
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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backIcon: {
    width: 14,
    height: 14,
  },
  headerTitle: {
    fontFamily: fonts.rubikBold,
    fontSize: 20,
    color: colors.description,
    fontWeight: "bold",
    textAlign: "left",
  },
  filterIcon: {
    width: 20,
    height: 20,
  },
  scrollContent: {
    padding: 20,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 55,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
  },
  filterButton: {
    padding: 10,
  },
  tutorCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tutorInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  imagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.lightGray,
    overflow: "hidden",
    marginRight: 12,
  },
  tutorImage: {
    width: "100%",
    height: "100%",
  },
  textContainer: {
    flex: 1,
  },
  tutorName: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.description,
    marginBottom: 2,
    fontWeight: "bold",
  },
  tutorRole: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.description,
    opacity: 0.7,
    marginBottom: 6,
  },
  tagRow: {
    flexDirection: "row",
    gap: 8,
  },
  tag: {
    backgroundColor: "#FFF0F5",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  tagText: {
    fontFamily: fonts.rubik,
    fontSize: 10,
    color: colors.secondary,
    fontWeight: "bold",
  },
  priceAction: {
    alignItems: "flex-end",
    marginLeft: 10,
  },
  price: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.primary,
    marginBottom: 8,
    fontWeight: "bold",
  },
  bookButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  bookText: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.white,
    fontWeight: "bold",
  },
});
