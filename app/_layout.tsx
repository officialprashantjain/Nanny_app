import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useFonts, ADLaMDisplay_400Regular } from '@expo-google-fonts/adlam-display';
import { Provider } from 'react-redux';
import { store } from '@/src/redux/store';

import { useColorScheme } from '@/hooks/use-color-scheme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded, error] = useFonts({
    ADLaMDisplay_400Regular,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <Stack screenOptions={{ 
            headerShown: false,
            contentStyle: { backgroundColor: "#FFFFFF" }
          }}>
            {/* Main App segments nested under /(main) */}
            <Stack.Screen name="(onboarding)" options={{ headerShown: false, animation: 'none' }} />
            <Stack.Screen name="(auth)/signup" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)/subscription" options={{ headerShown: false }} />
            <Stack.Screen name="(main)/Home" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/detail" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/sidebar" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/overview" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/synopsis" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/playing" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/sub-module/submodules" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/sub-module/submodule-synopsis" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/sub-module/synopsis-video" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/sub-module/video-collection" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/sub-module/beliefs" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/sub-module/key-ideas" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/sub-module/daily-practice" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/sub-module/nature-walk" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/sub-module/playing-courses" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/course/sub-module/submit-review" options={{ headerShown: false }} />
          
          {/* Tutor Booking Flow */}
          <Stack.Screen name="(main)/tutor/Live_tutor_details" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/counselorProfile" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/choose_time" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/messages" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/session_request" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/timer_screen" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/incoming_call" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/fallback_screen" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/order_details" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/payment_screen" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/payment_success" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/razorpay_mock" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/contact_list" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/tutor/video_call" options={{ headerShown: false }} />

          {/* Menu Drawer Screens */}
          <Stack.Screen name="(main)/menu_drawer/profile" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/menu_drawer/notification" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/menu_drawer/rating_review" options={{ headerShown: false }} />
          <Stack.Screen name="(main)/menu_drawer/booking/index" options={{ headerShown: false }} />
        </Stack>
        <StatusBar style="dark" />
      </ThemeProvider>
    </SafeAreaProvider>
    </Provider>
  );
}

