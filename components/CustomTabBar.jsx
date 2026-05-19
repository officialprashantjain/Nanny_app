import React from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { CustomImage as Image } from './CustomImage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../constants/color';

const { width } = Dimensions.get('window');

export function CustomTabBar({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();

  const focusedRoute = state.routes[state.index];
  const hideOnScreens = ['home/filter', 'home/filter_result'];
  
  if (hideOnScreens.includes(focusedRoute.name)) {
    return null;
  }

  return (
    <View style={[styles.container, { bottom: insets.bottom + 20 }]}>
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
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
          if (route.name === 'home/index') {
            icon = isFocused ? require('../assets/icons/home-purple.svg') : require('../assets/icons/home-nav.svg');
          } else if (route.name === 'pediatration/index') {
            icon = isFocused ? require('../assets/icons/pediatration-purple.svg') : require('../assets/icons/pediatration.svg');
          } else if (route.name === 'booking/index') {
            icon = isFocused ? require('../assets/icons/booking-purple.svg') : require('../assets/icons/booking.svg');
          } else if (route.name === 'settings/index') {
            icon = isFocused ? require('../assets/icons/settings-purple.svg') : require('../assets/icons/settings.svg');
          }

          // Skip rendering if no icon mapped (e.g. hidden screens)
          if (!icon) return null;

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tabItem}
            >
              <Image 
                source={icon} 
                style={styles.icon} 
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
    shadowOffset: {
      width: 0,
      height: 10,
    },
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
  },
});
