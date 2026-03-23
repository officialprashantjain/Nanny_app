import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import { Fonts } from "../../../src/constants/fonts";

const RESULTS = [
  {
    id: "1",
    name: "Dionne Pena",
    university: "Indiana University",
    price: "₹30/hr",
    tag: "5 slots left",
  },
  {
    id: "2",
    name: "Robert Fox",
    university: "University of Oxford",
    price: "₹36/hr",
    tag: "3 slots left",
  },
  {
    id: "3",
    name: "Dianne Russell",
    university: "Drexel University",
    price: "₹36/hr",
    tag: "5 slots left",
  },
  {
    id: "4",
    name: "Guy Hawkins",
    university: "Avenue University",
    price: "₹36/hr",
    tag: "4 slots left",
  },
  {
    id: "5",
    name: "Julia Alvarado",
    university: "Harvard Business School",
    price: "₹36/hr",
    tag: "5 slots left",
  },
  {
    id: "6",
    name: "Albert Flores",
    university: "Wake Forest University",
    price: "₹36/hr",
    tag: "3 slots left",
  },
];

export default function FilterResultsScreen() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons
            name="chevron-back"
            size={22}
            color={Colors.neutral.darker}
          />
          <Text style={styles.headerTitle}>Filtered Results</Text>
        </TouchableOpacity>
      </View>

      {/* Search + filter count */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Image
            source={require("../../../assets/svgs/search.svg")}
            style={styles.searchIcon}
            contentFit="contain"
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search a course..."
            placeholderTextColor={Colors.text.light}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.filterBadge}>
          <Image
            source={require("../../../assets/svgs/adjustment.svg")}
            style={styles.filterIcon}
            contentFit="contain"
            tintColor={Colors.white}
          />
          <Text style={styles.filterCount}>6 Filters</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={RESULTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.resultCard}>
            <Image
              source={require("../../../assets/svgs/expert.svg")}
              style={styles.avatar}
              contentFit="cover"
            />
            <View style={styles.resultInfo}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.university}>{item.university}</Text>
              <View style={styles.tagBadge}>
                <Text style={styles.tagText}>{item.tag}</Text>
              </View>
            </View>
            <View style={styles.rightCol}>
              <Text style={styles.price}>{item.price}</Text>
              <Text style={styles.perHr}>Per hr</Text>
            </View>
          </View>
        )}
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
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.lighter,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.neutral.offWhite,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchIcon: {
    width: 18,
    height: 18,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
    paddingVertical: 0,
  },
  filterBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 6,
  },
  filterIcon: {
    width: 16,
    height: 16,
  },
  filterCount: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 30,
    gap: 20,
  },
  resultCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.neutral.lighter,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.neutral.light,
  },
  resultInfo: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  university: {
    fontSize: 13,
    color: Colors.neutral.medium,
    fontFamily: Fonts.regular,
  },
  tagBadge: {
    backgroundColor: Colors.ui.tagBackground,
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: "flex-start",
    marginTop: 3,
  },
  tagText: {
    fontSize: 11,
    color: Colors.primary,
    fontWeight: "600",
    fontFamily: Fonts.regular,
  },
  rightCol: {
    alignItems: "flex-end",
  },
  price: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.neutral.darker,
    fontFamily: Fonts.regular,
  },
  perHr: {
    fontSize: 12,
    color: Colors.text.light,
    fontFamily: Fonts.regular,
    marginTop: 1,
  },
});
