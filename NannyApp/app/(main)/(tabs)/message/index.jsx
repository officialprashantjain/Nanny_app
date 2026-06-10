import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../../constants/color';
import { fonts } from '../../../../constants/font';

export default function MessageScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Message feature will come here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: fonts.rubikBold,
    fontSize: 18,
    color: colors.primary,
  }
});
