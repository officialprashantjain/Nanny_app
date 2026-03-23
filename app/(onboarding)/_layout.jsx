import { Stack } from "expo-router";

export default function OnboardingLayout() {
  return (
    <Stack
      screenOptions={{ 
        headerShown: false, 
        animation: "slide_from_right",
        contentStyle: { backgroundColor: "#FFFFFF" }
      }}
    >
      <Stack.Screen name="splash" />
      <Stack.Screen name="welcome" />
      <Stack.Screen name="counsellors" />
      <Stack.Screen name="quizzes" />
    </Stack>
  );
}
