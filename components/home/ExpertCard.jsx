import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CustomImage as Image } from '../CustomImage';
import { useRouter } from 'expo-router';
import { colors } from '../../constants/color';
import { fonts } from '../../constants/font';

export function ExpertCard({ name, description, imageType }) {
  const router = useRouter();
  const imageSource = imageType === 'nanny' 
    ? require('../../assets/icons/nanny-image.svg') 
    : require('../../assets/icons/expert-image.svg');

  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => router.push({
        pathname: '/(main)/tutor',
        params: { name, category: description }
      })}
    >
      <View style={styles.imageContainer}>
        <Image 
          source={imageSource} 
          style={styles.image} 
          contentFit="cover"
        />
      </View>
      <Text style={styles.name} numberOfLines={1}>{name}</Text>
      <Text style={styles.description} numberOfLines={2}>{description}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 140,
    backgroundColor: colors.white,
    borderRadius: 20,
    marginRight: 15,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 10,
  },
  imageContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    marginBottom: 8,
    backgroundColor: colors.lightGray,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  name: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
    textAlign: 'center',
    marginBottom: 4,
    fontWeight:'bold'
  },
  description: {
    fontFamily: fonts.rubik,
    fontSize: 11,
    color: colors.description,
    textAlign: 'center',
    opacity: 0.7,
  },
});
