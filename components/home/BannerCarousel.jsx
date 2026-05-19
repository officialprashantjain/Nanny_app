import React, { useRef, useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions, Animated, FlatList } from 'react-native';
import { CustomImage as Image } from '../CustomImage';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width * 0.75;
const ITEM_SPACING = (width - ITEM_WIDTH) / 2;

const BANNERS = [
  { id: '1', source: require('../../assets/icons/banner.svg') },
  { id: '2', source: require('../../assets/icons/banner.svg') },
  { id: '3', source: require('../../assets/icons/banner.svg') },
  { id: '4', source: require('../../assets/icons/banner.svg') },
  { id: '5', source: require('../../assets/icons/banner.svg') },
  { id: '6', source: require('../../assets/icons/banner.svg') },
];

export function BannerCarousel() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % BANNERS.length;
      setCurrentIndex(nextIndex);
      flatListRef.current?.scrollToOffset({
        offset: nextIndex * ITEM_WIDTH,
        animated: true,
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <View style={styles.container}>
      <Animated.FlatList
        ref={flatListRef}
        data={BANNERS}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_WIDTH}
        decelerationRate="fast"
        contentContainerStyle={{
          paddingHorizontal: ITEM_SPACING,
        }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 1) * ITEM_WIDTH,
            index * ITEM_WIDTH,
            (index + 1) * ITEM_WIDTH,
          ];

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.9, 1.05, 0.9],
            extrapolate: 'clamp',
          });

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.7, 1, 0.7],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View style={[
              styles.itemContainer,
              { transform: [{ scale }], opacity }
            ]}>
              <Image 
                source={item.source} 
                style={styles.bannerImage} 
                contentFit="contain"
              />
            </Animated.View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
  },
  itemContainer: {
    width: ITEM_WIDTH,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
});
