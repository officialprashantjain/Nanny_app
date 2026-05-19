import { Tabs } from 'expo-router';
import { SocialTabBar } from '../../../components/SocialTabBar';

export default function SocialMediaLayout() {
  return (
    <Tabs
      tabBar={(props) => <SocialTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" options={{ title: 'Feed' }} />
      <Tabs.Screen name="reels" options={{ title: 'Reels' }} />
      <Tabs.Screen name="create" options={{ title: 'Create' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
