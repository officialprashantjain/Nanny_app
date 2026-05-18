import { View, Text, StyleSheet, Pressable, SafeAreaView } from "react-native";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";
import { SignUpHeader } from "../../../components/SignUpHeader";

export default function RoleScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerWrapper}>
        <SignUpHeader showBack={false} />
      </View>

      <View style={styles.content}>
        <View style={styles.centerWrapper}>
          <Text style={styles.title}>
            Welcome to Hey Shishu!{"\n"}What's your Child age?
          </Text>

          <Text style={styles.subtittle}>Select an option from below</Text>

          <View style={styles.optionsContainer}>
            <Pressable onPress={() => router.push("/(auth)/signup/phone")}>
              {({ pressed }) => (
                <View
                  style={[
                    styles.optionCard,
                    pressed && { backgroundColor: colors.secondary },
                  ]}
                >
                  <View style={styles.iconWrapper}>
                    <Image
                      source={require("../../../assets/icons/kid1.svg")}
                      style={styles.iconCircle}
                      contentFit="contain"
                    />
                  </View>

                  <Text
                    style={[
                      styles.optionText,
                      pressed && { color: colors.white },
                    ]}
                  >
                    0 to 3 years
                  </Text>
                </View>
              )}
            </Pressable>

            <Pressable onPress={() => router.push("/(auth)/signup/phone")}>
              {({ pressed }) => (
                <View
                  style={[
                    styles.optionCard,
                    pressed && { backgroundColor: colors.secondary },
                  ]}
                >
                  <View style={styles.iconWrapper}>
                    <Image
                      source={require("../../../assets/icons/kid2.svg")}
                      style={styles.iconCircle}
                      contentFit="contain"
                    />
                  </View>

                  <Text
                    style={[
                      styles.optionText,
                      pressed && { color: colors.white },
                    ]}
                  >
                    4 to 7 years
                  </Text>
                </View>
              )}
            </Pressable>

            <Pressable onPress={() => router.push("/(auth)/signup/phone")}>
              {({ pressed }) => (
                <View
                  style={[
                    styles.optionCard,
                    pressed && { backgroundColor: colors.secondary },
                  ]}
                >
                  <View style={styles.iconWrapper}>
                    <Image
                      source={require("../../../assets/icons/kid3.svg")}
                      style={styles.iconCircle}
                      contentFit="contain"
                    />
                  </View>

                  <Text
                    style={[
                      styles.optionText,
                      pressed && { color: colors.white },
                    ]}
                  >
                    7 to 10 years
                  </Text>
                </View>
              )}
            </Pressable>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <Pressable onPress={() => router.push("/(auth)/login")}>
            <Text style={styles.linkText}> Log in</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerWrapper: {
    marginTop: 30,
  },

  content: {
    flex: 1,
    paddingHorizontal: 25,
  },

  centerWrapper: {
    flex: 1,
    justifyContent: "center",
  },

  title: {
    fontFamily: fonts.chocoShake,
    fontSize: 28,
    color: colors.primary,
    textAlign: "center",
    lineHeight: 36,
    marginBottom: 50,
  },

  subtittle: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    textAlign: "center",
    marginBottom: 40,
  },

  optionsContainer: {
    gap: 20,
  },

  optionCard: {
    backgroundColor: colors.white,
    width: "85%",
    alignSelf: "center",
    padding: 12,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0F0F0",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },

  iconWrapper: {
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  iconCircle: {
    width: 40,
    height: 40,
  },

  optionText: {
    fontFamily: fonts.rubik,
    fontSize: 18,
    color: colors.description,
    fontWeight: "500",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    paddingBottom: 60,
  },

  footerText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
  },

  linkText: {
    fontFamily: fonts.rubikBold,
    fontSize: 14,
    color: colors.primary,
    fontWeight: "bold",
  },
});
