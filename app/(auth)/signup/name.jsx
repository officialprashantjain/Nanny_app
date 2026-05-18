import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors } from '../../../constants/color';
import { fonts } from '../../../constants/font';
import { SignUpHeader } from '../../../components/SignUpHeader';
import { CustomButton } from '../../../components/CustomButton';
import { CustomInput } from '../../../components/CustomInput';

export default function NameScreen() {
  const router = useRouter();
  const [name, setName] = useState('');

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <SignUpHeader />
      
      <KeyboardAvoidingView 
        behavior="padding"
        style={styles.content}
      >
        <View style={styles.topSection}>
          <Text style={styles.title}>What's your name?</Text>
          <Text style={styles.subtitle}>Enter your full name to continue</Text>
          <Text style={styles.sublabel}>Full Name</Text>
          
          <CustomInput 
            placeholder="John Doe"
            value={name}
            onChangeText={setName}
            inputStyle={{ borderColor: colors.description }}
          />
        </View>

        <View style={styles.footer}>
          <CustomButton 
            title="Continue" 
            onPress={() => router.push('/(auth)/signup/email')} 
            disabled={name.trim().length === 0}
            style={{
              borderRadius: 30,
            }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 40,
    justifyContent: 'space-between',
  },
  topSection: {
    alignItems: 'flex-start',
  },
  title: {
    fontFamily: fonts.chocoShake,
    fontSize: 28,
    color: colors.primary,
    textAlign: 'left',
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    textAlign: 'left',
    marginBottom: 40,
  },
  sublabel:{
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  footer: {
    marginBottom: 60,
  },
});
