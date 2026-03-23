import { Stack } from 'expo-router';
import React from 'react';

export default function HomeLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="filter" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="filter-results" options={{ animation: 'slide_from_right' }} />


    </Stack>
  );
}
