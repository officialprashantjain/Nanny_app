import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Entypo } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors } from '../../../constants/color';
import { fonts } from '../../../constants/font';
import { SignUpHeader } from '../../../components/SignUpHeader';
import { CustomButton } from '../../../components/CustomButton';
import { CustomInput } from '../../../components/CustomInput';

const COLLEGES = [
  'Harvard University',
  'Stanford University',
  'Massachusetts Institute of Technology',
  'University of Oxford',
  'University of Cambridge',
  'Indian Institute of Technology Delhi',
  'Indian Institute of Management Bangalore',
  'University of Delhi',
];

const MAJORS = [
  'Computer Science',
  'Mechanical Engineering',
  'Electrical Engineering',
  'Business Administration',
  'Medicine',
  'Arts & Humanities',
  'Psychology',
  'Economics',
];

export default function EducationScreen() {
  const router = useRouter();
  const [universityId, setUniversityId] = useState('');
  const [major, setMajor] = useState('');
  const [university, setUniversity] = useState('');
  const [showUniversityDropdown, setShowUniversityDropdown] = useState(false);
  const [showMajorDropdown, setShowMajorDropdown] = useState(false);

  const toggleUniversity = () => {
    setShowUniversityDropdown(!showUniversityDropdown);
    setShowMajorDropdown(false);
  };

  const toggleMajor = () => {
    setShowMajorDropdown(!showMajorDropdown);
    setShowUniversityDropdown(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <SignUpHeader />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.content}
      >
        <View style={styles.topSection}>
          <Text style={styles.title}>Your education</Text>
          <Text style={styles.subtitle}>Tell us about your highest qualification</Text>
          
          <Text style={styles.sublabel}>University ID</Text>
          <CustomInput 
            placeholder="e.g. 12345678"
            value={universityId}
            onChangeText={setUniversityId}
            inputStyle={{ borderColor: colors.description }}
          />

          <Text style={styles.sublabel}>Major</Text>
          <CustomInput 
            placeholder="Select or Type Major"
            value={major}
            onChangeText={setMajor}
            rightIcon={
              <TouchableOpacity onPress={toggleMajor}>
                <Entypo name="chevron-small-down" size={24} color={colors.description} />
              </TouchableOpacity>
            }
            inputStyle={{ borderColor: colors.description }}
          />
          {showMajorDropdown && (
            <ScrollView style={styles.inlineDropdown} nestedScrollEnabled>
              {MAJORS.filter(m => m.toLowerCase().includes(major.toLowerCase())).map((item) => (
                <TouchableOpacity 
                  key={item}
                  style={styles.collegeItem}
                  onPress={() => {
                    setMajor(item);
                    setShowMajorDropdown(false);
                  }}
                >
                  <Text style={styles.collegeText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          <Text style={styles.sublabel}>University</Text>
          <CustomInput 
            placeholder="Select or Type University"
            value={university}
            onChangeText={setUniversity}
            rightIcon={
              <TouchableOpacity onPress={toggleUniversity}>
                <Entypo name="chevron-small-down" size={24} color={colors.description} />
              </TouchableOpacity>
            }
            inputStyle={{ borderColor: colors.description }}
          />
          {showUniversityDropdown && (
            <ScrollView style={styles.inlineDropdown} nestedScrollEnabled>
              {COLLEGES.filter(c => c.toLowerCase().includes(university.toLowerCase())).map((item) => (
                <TouchableOpacity 
                  key={item}
                  style={styles.collegeItem}
                  onPress={() => {
                    setUniversity(item);
                    setShowUniversityDropdown(false);
                  }}
                >
                  <Text style={styles.collegeText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        <View style={styles.footer}>
          <CustomButton 
            title="Continue" 
            onPress={() => router.push('/(auth)/signup/photo')} 
            disabled={!universityId || !major || !university}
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
    width: '100%',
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
  sublabel: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  dropdownTrigger: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    width: '100%',
    height: 58,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 16,
    fontFamily: fonts.rubik,
    color: colors.description,
  },
  footer: {
    marginBottom: 60,
  },
  inlineDropdown: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    borderRadius: 12,
    marginTop: 4,
    marginBottom: 16,
    maxHeight: 200,
    width: '100%',
    overflow: 'hidden',
  },
  collegeItem: {
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  collegeText: {
    fontSize: 16,
    fontFamily: fonts.rubik,
    color: colors.description,
  },
});
