import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Colors } from "../../../../src/constants/colors";
import { Fonts } from "../../../../src/constants/fonts";

const { height } = Dimensions.get("window");

const SupportTickets = () => {
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);
  const [tickets, setTickets] = useState([
    {
      id: "TICK-6789",
      subject: "Robert Fox not completed",
      description:
        "We're sorry to hear you're having trouble ",
      date: "24 Mar",
    },
    {
      id: "TICK-6780",
      subject: "I'm facing loging issue in my account",
      description: "We're sorry to hear you're having trouble",
      date: "20 Mar",
    },
  ]);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Image source={require("../../../../assets/svgs/back-arrow.svg")} style={{ width: 24, height: 24 }} />
          <Text style={styles.headerTitle}>Support Tickets</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.sectionTitle}>Support Tickets</Text>
            <TouchableOpacity
              style={styles.newTicketButtonTop}
              onPress={() => setIsOverlayVisible(true)}
            >
              <Image source={require("../../../../assets/svgs/circular_plus.svg")} style={{ width: 16, height: 16, tintColor: Colors.white }} />
              <Text style={styles.newTicketButtonText}>New Ticket</Text>
            </TouchableOpacity>
          </View>

          {tickets.map((ticket) => (
            <TouchableOpacity
              key={ticket.id}
              style={styles.ticketCard}
            >
              <View style={styles.ticketHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.ticketId}>{ticket.id}</Text>
                </View>
                <Text style={styles.ticketDate}>{ticket.date}</Text>
              </View>
              <Text style={styles.ticketSubject} numberOfLines={1}>{ticket.subject}</Text>
              <Text style={styles.ticketDesc} numberOfLines={2}>
                {ticket.description}
              </Text>

              <View style={styles.ticketTagsRow}>
                <View style={[styles.statusBadge, { borderColor: "#EF4444" }]}>
                  <Text style={[styles.statusText, { color: "#EF4444" }]}>Urgent</Text>
                </View>
                <View style={styles.commentBadge}>
                  <Image source={require("../../../../assets/svgs/mail1.svg")} style={{ width: 14, height: 14 }} />
                  <Text style={styles.commentText}>12</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* New Ticket Overlay */}
      <Modal visible={isOverlayVisible} transparent animationType="slide">
        <View style={styles.overlayContainer}>
          <TouchableOpacity
            style={styles.overlayDimmer}
            onPress={() => setIsOverlayVisible(false)}
          />
          <View style={styles.overlayContent}>
            <View style={styles.overlayHeader}>
              <Text style={styles.overlayTitle}>Create a Support Ticket</Text>
              <TouchableOpacity onPress={() => setIsOverlayVisible(false)}>
                <Image source={require("../../../../assets/svgs/black_cross.svg")} style={{ width: 15, height: 15 }} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Subject</Text>
                <TouchableOpacity style={styles.dropdown}>
                  <Text style={styles.dropdownValue}>Choose a Subject</Text>
                  <Image source={require("../../../../assets/svgs/dropdown.svg")} style={{ width: 12, height: 12}} />
                </TouchableOpacity>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Ticket Title</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    placeholder="Choose a Subject"
                    style={styles.input}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Priority</Text>
                <TouchableOpacity style={styles.dropdown}>
                  <Text style={styles.dropdownValue}>Choose a Subject</Text>
                  <Image source={require("../../../../assets/svgs/dropdown.svg")} style={{ width: 12, height: 12}} />
                </TouchableOpacity>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Description</Text>
                <View
                  style={[
                    styles.inputContainer,
                    { height: 120, alignItems: "flex-start", paddingTop: 12 },
                  ]}
                >
                  <TextInput
                    placeholder="e.g. client didn't meet..."
                    style={styles.input}
                    multiline
                    textAlignVertical="top"
                  />
                </View>
              </View>

              <View style={styles.overlayButtons}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setIsOverlayVisible(false)}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.createButton}>
                  <Text style={styles.createText}>Create Ticket</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 0,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    fontWeight: "700",
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    fontWeight: "700",
  },
  newTicketButtonTop: {
    backgroundColor: "#7DABA0", // Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  newTicketButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontFamily: Fonts.regular,
    fontWeight: "500",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  content: {
    padding: 20,
  },
  ticketCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB", // F3F4F6
  },
  ticketHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  ticketSubject: {
    fontSize: 16,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    fontWeight: "600",
    marginBottom: 4,
  },
  ticketId: {
    fontSize: 13,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  ticketDate: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  ticketDesc: {
    fontSize: 13,
    color: Colors.neutral.medium,
    lineHeight: 18,
    marginBottom: 16,
  },
  ticketTagsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    borderWidth: 1,
    backgroundColor: Colors.white,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "500",
  },
  commentBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  commentText: {
    fontSize: 12,
    color: Colors.neutral.darker,
    fontWeight: "500",
  },
  overlayContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlayDimmer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  overlayContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: height * 0.8,
  },
  overlayHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  overlayTitle: {
    fontSize: 20,
    fontFamily: Fonts.regular,
    color: Colors.neutral.darker,
    fontWeight: "700",
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 17,
    color: Colors.neutral.darker,
    marginBottom: 8,
    fontFamily: Fonts.regular,
  },
  inputContainer: {
    height: 50,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: "#FAFAFA",
  },
  dropdown: {
    height: 50,
    borderWidth: 1,
    borderColor: Colors.neutral.light,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    backgroundColor: "#FAFAFA",
  },
  dropdownValue: {
    fontSize: 14,
    color: Colors.neutral.medium,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.neutral.darker,
  },
  overlayButtons: {
    flexDirection: "row",
    gap: 15,
    marginTop: 10,
    marginBottom: 20,
  },
  cancelButton: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },
  cancelText: {
    fontSize: 15,
    color: Colors.neutral.darker,
    fontWeight: "600",
  },
  createButton: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#7DABA0",
    justifyContent: "center",
    alignItems: "center",
  },
  createText: {
    fontSize: 15,
    color: Colors.white,
    fontWeight: "600",
  },
});

export default SupportTickets;
