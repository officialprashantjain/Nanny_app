import { Tabs } from 'expo-router';
import { CustomTabBar } from '../../../components/CustomTabBar';

export default function TabsLayout() {
  return (
    <Tabs 
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="home/index" options={{ title: 'Home' }} />
      <Tabs.Screen name="pediatration/index" options={{ title: 'Pediatration' }} />
      <Tabs.Screen name="booking/index" options={{ title: 'Booking' }} />
      <Tabs.Screen name="settings/index" options={{ title: 'Settings' }} />
    </Tabs>
  );
}

