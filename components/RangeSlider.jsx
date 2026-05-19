import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { colors } from '../constants/color';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SLIDER_WIDTH = SCREEN_WIDTH - 80;
const THUMB_SIZE = 24;

export function RangeSlider({ min, max, onValueChange }) {
  const low = useSharedValue(0);
  const high = useSharedValue(SLIDER_WIDTH);

  const lowStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: low.value }],
  }));

  const highStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: high.value }],
  }));

  const trackStyle = useAnimatedStyle(() => ({
    left: low.value + THUMB_SIZE / 2,
    width: high.value - low.value,
  }));

  const lowStart = useSharedValue(0);
  const highStart = useSharedValue(SLIDER_WIDTH);

  const lowGesture = Gesture.Pan()
    .onStart(() => {
      lowStart.value = low.value;
    })
    .onUpdate((event) => {
      const next = event.translationX + lowStart.value;
      if (next >= 0 && next <= high.value - THUMB_SIZE) {
        low.value = next;
      }
    });

  const highGesture = Gesture.Pan()
    .onStart(() => {
      highStart.value = high.value;
    })
    .onUpdate((event) => {
      const next = event.translationX + highStart.value;
      if (next >= low.value + THUMB_SIZE && next <= SLIDER_WIDTH) {
        high.value = next;
      }
    });

  return (
    <View style={styles.container}>
      <View style={styles.trackBackground} />
      <Animated.View style={[styles.trackActive, trackStyle]} />
      
      <GestureDetector gesture={lowGesture}>
        <Animated.View style={[styles.thumb, lowStyle]} />
      </GestureDetector>

      <GestureDetector gesture={highGesture}>
        <Animated.View style={[styles.thumb, highStyle]} />
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: SLIDER_WIDTH + THUMB_SIZE,
    height: 40,
    justifyContent: 'center',
    marginTop: 10,
  },
  trackBackground: {
    position: 'absolute',
    height: 4,
    width: SLIDER_WIDTH,
    backgroundColor: colors.gray,
    borderRadius: 2,
    left: THUMB_SIZE / 2,
  },
  trackActive: {
    position: 'absolute',
    height: 4,
    backgroundColor: colors.secondary,
    borderRadius: 2,
  },
  thumb: {
    position: 'absolute',
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.secondary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
});
