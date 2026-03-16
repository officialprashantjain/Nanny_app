import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Colors } from "../../../src/constants/colors";
import AuthHeader from "../../../src/components/ui/auth/AuthHeader";
import AuthTitle from "../../../src/components/ui/auth/AuthTitle";
import AuthInput from "../../../src/components/ui/auth/AuthInput";
import AuthButton from "../../../src/components/ui/auth/AuthButton";

const Email = () => {
  const [email, setEmail] = React.useState("");

  const handleContinue = () => {
    router.push("/main/signup/education");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <AuthHeader />
        <View style={styles.content}>
          <AuthTitle title="What's your email?" />

          <AuthInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="johndoe@email.com"
            keyboardType="email-address"
            leftElement={
              <Image
                source={require("../../../assets/svgs/mail1.svg")}
                style={{ width: 20, height: 20, marginRight: 10 }}
                contentFit="contain"
              />
            }
          />

          <AuthButton
            title="Continue"
            onPress={handleContinue}
            disabled={!email}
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

export default Email;
