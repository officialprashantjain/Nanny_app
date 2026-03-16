import { Redirect } from "expo-router";

/**
 * App entry point.
 * Redirects to onboarding splash on first open.
 * In future, add AsyncStorage check here:
 *   - if (hasCompletedOnboarding) → /(tabs)
 *   - else → /(onboarding)/splash
 */
export default function Index() {
  return <Redirect href="/main/onboarding/splash" />;
}
