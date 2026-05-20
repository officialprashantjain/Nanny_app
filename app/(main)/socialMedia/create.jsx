import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomImage as Image } from '../../../components/CustomImage';
import { colors } from '../../../constants/color';
import { fonts } from '../../../constants/font';

import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';

const OPTIONS = [
  { 
    label: 'Upload Reel', 
    icon: require('../../../assets/icons/reels.png'),
    type: 'reel'
  },
  { 
    label: 'Create Post', 
    icon: require('../../../assets/icons/post.svg'),
    type: 'post'
  },
];

export default function CreateScreen() {
  const router = useRouter();

  const handleOptionPress = async (type) => {
    if (type === 'reel') {
      // const result = await ImagePicker.launchImageLibraryAsync({
      //   mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      //   allowsEditing: true,
      //   quality: 1,
      // });

      // if (!result.canceled) {
       
      // }
      router.push('/(main)/socialMedia/uploadReelEdit');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Create</Text>
      <View style={styles.list}>
        {OPTIONS.map((opt, i) => (
          <TouchableOpacity 
            key={i} 
            style={styles.option}
            onPress={() => handleOptionPress(opt.type)}
          >
            <View style={styles.iconWrap}>
              <Image source={opt.icon} style={styles.icon} contentFit="contain" />
            </View>
            <Text style={styles.optionLabel}>{opt.label}</Text>
            <Image source={require('../../../assets/icons/right arrow.svg')} style={styles.arrow} contentFit="contain" />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 25,
  },
  title: {
    fontFamily: fonts.chocoShake,
    fontSize: 28,
    color: colors.primary,
    marginTop: 20,
    marginBottom: 30,
  },
  list: {
    gap: 15,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    // backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  icon: {
    width: 22,
    height: 22,
  },
  optionLabel: {
    flex: 1,
    fontFamily: fonts.rubik,
    fontSize: 16,
    fontWeight: '600',
    color: colors.description,
  },
  arrow: {
    width: 16,
    height: 16,
  },
});
