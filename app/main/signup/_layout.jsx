import { Stack } from "expo-router";

export default function SignupLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: { backgroundColor: "#FFFFFF" },
      }}
    >
      <Stack.Screen name="role-separator" />
      <Stack.Screen name="enter-phone" />
      <Stack.Screen name="verify-otp" />
      <Stack.Screen name="full-name" />
      <Stack.Screen name="email" />
      <Stack.Screen name="education" />
      <Stack.Screen name="upload-photo" />
      <Stack.Screen name="congrats" />
    </Stack>
  );
}
