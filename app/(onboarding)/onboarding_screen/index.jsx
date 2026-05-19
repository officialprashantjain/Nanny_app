import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CustomImage as Image } from "../../../components/CustomImage";
import { useRouter } from "expo-router";
import { colors } from "../../../constants/color";
import { fonts } from "../../../constants/font";

const { width } = Dimensions.get("window");

const onboardingData = [
  {
    id: "1",
    title: "Welcome to Hey Shishu",
    description:
      "Your go-to platform for live sessions and on-demand solution. Make it easy to help you learn and grow!",
    image: require("../../../assets/icons/onboarding1.svg"),
  },
  {
    id: "2",
    title: "Live Session with Counsellors",
    description:
      "Join live with top counsellors. Get on-board counselling with real-time feedback and support.",
    image: require("../../../assets/icons/onboarding2.svg"),
  },
  {
    id: "3",
    title: "Engage with Quizzes",
    description:
      "Test your knowledge with interactive quizzes. Track your progress and reinforce your learning!",
    image: require("../../../assets/icons/onboarding3.svg"),
  },
];

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slidesRef = useRef(null);
  const router = useRouter();

  const viewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems && viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleSkip = () => {
    router.replace("/(auth)/signup");
  };

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      slidesRef.current.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      handleSkip();
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.slide}>
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.image} contentFit="contain" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <TouchableOpacity onPress={handleNext} activeOpacity={0.7}>
          <Image
            source={require("../../../assets/icons/arrow-onboarding.svg")}
            style={styles.arrowIcon}
            contentFit="contain"
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {currentIndex !== onboardingData.length - 1 && (
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={onboardingData}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={viewableItemsChanged}
        viewabilityConfig={viewConfig}
        ref={slidesRef}
        style={{ flex: 1 }}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {onboardingData.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          ))}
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
  skipButton: {
    padding: 20,
    alignSelf: "flex-end",
  },
  skipText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.primary,
  },
  slide: {
    width,
    alignItems: "center",
    paddingHorizontal: 40,
  },
  imageContainer: {
    flex: 0.6,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 300,
    height: 300,
  },
  textContainer: {
    flex: 0.4,
    alignItems: "center",
  },
  title: {
    fontFamily: fonts.chocoShake,
    fontSize: 28,
    color: colors.primary,
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "400",
  },
  description: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    textAlign: "center",
    lineHeight: 22,
    fontWeight: "800",
  },
  arrowIcon: {
    width: 50,
    height: 50,
    marginTop: 20,
  },
  footer: {
    paddingBottom: 50,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    width: 20,
    backgroundColor: colors.primary,
  },
  inactiveDot: {
    width: 8,
    backgroundColor: colors.gray,
  },
});
