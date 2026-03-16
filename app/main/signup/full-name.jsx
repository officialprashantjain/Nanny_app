import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import AuthHeader from "../../../src/components/ui/auth/AuthHeader";
import AuthTitle from "../../../src/components/ui/auth/AuthTitle";
import AuthInput from "../../../src/components/ui/auth/AuthInput";
import AuthButton from "../../../src/components/ui/auth/AuthButton";

const FullName = () => {
  const [name, setName] = React.useState("");

  const handleContinue = () => {
    router.push("/main/signup/email");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <AuthHeader />
        <View style={styles.content}>
          <AuthTitle title="What's your name?" />

          <AuthInput
            label="Full Name"
            value={name}
            onChangeText={setName}
            placeholder="John Doe"
          />

          <AuthButton
            title="Continue"
            onPress={handleContinue}
            disabled={!name}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.screen,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 10,
  },
  content: {
    flex: 1,
    marginTop: 20,
  },
});

export default FullName;
