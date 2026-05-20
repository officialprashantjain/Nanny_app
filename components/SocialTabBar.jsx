import React from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { CustomImage as Image } from './CustomImage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../constants/color';

const { width } = Dimensions.get('window');

export function SocialTabBar({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();

  const focusedOptions = descriptors[state.routes[state.index].key].options;

  const router = useRouter();

  if (focusedOptions.tabBarStyle?.display === 'none') {
    return null;
  }

  return (
    <View style={[styles.container, { bottom: insets.bottom + 0 }]}>
      <View style={styles.tabBar}>
        {/* Custom Home Icon to navigate out of Social Media */}
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.push('/(main)/home')}
        >
          <Image
            source={require('../assets/icons/home-nav.svg')}
            style={styles.icon}
            contentFit="contain"
          />
        </TouchableOpacity>

        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          let icon;

          if (route.name === 'index') {
            icon = isFocused
              ? require('../assets/icons/feed.svg')
              : require('../assets/icons/feed.svg');
          } else if (route.name === 'reels') {
            icon = isFocused
              ? require('../assets/icons/reels.png')
              : require('../assets/icons/reels.png');
          } else if (route.name === 'create') {
            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                style={styles.createButton}
              >
                <View style={styles.createInner}>
                  <Image
                    source={require('../assets/icons/add.png')}
                    style={styles.createIcon}
                    contentFit="contain"
                  />
                </View>
              </TouchableOpacity>
            );
          } else if (route.name === 'profile') {
            icon = isFocused
              ? require('../assets/icons/user.svg')
              : require('../assets/icons/user.svg');
          }

          if (!icon) return null;

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tabItem}
            >
              <Image
                source={icon}
                style={[styles.icon, isFocused && styles.iconFocused]}
                contentFit="contain"
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: width,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    width: '100%',
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 10,
  },
  tabItem: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 28,
    height: 28,
    opacity: 0.4,
  },
  iconFocused: {
    opacity: 1,
  },
  createButton: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  createInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    // backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createIcon: {
    width: 24,
    height: 24,
  },
});
