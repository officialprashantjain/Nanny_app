import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomImage as Image } from '../../../components/CustomImage';
import { colors } from '../../../constants/color';
import { fonts } from '../../../constants/font';

export default function SocialProfileScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.profileSection}>
        <Image
          source={require('../../../assets/icons/nanny-image.svg')}
          style={styles.avatar}
          contentFit="cover"
        />
        <Text style={styles.name}>Parth Sharma</Text>
        <Text style={styles.handle}>@parthsharma</Text>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statNum}>24</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <Text style={styles.statNum}>1.2k</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <Text style={styles.statNum}>348</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  profileSection: {
    alignItems: 'center',
    paddingTop: 30,
    paddingHorizontal: 25,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  name: {
    fontFamily: fonts.chocoShake,
    fontSize: 24,
    color: colors.primary,
    marginTop: 12,
  },
  handle: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.gray,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    width: '100%',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },
  stat: {
    alignItems: 'center',
  },
  statNum: {
    fontFamily: fonts.rubik,
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.description,
  },
  statLabel: {
    fontFamily: fonts.rubik,
    fontSize: 12,
    color: colors.gray,
    marginTop: 4,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: colors.lightGray,
  },
});
