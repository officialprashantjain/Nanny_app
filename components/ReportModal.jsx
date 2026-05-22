import React, { useState } from 'react';
import { 
  Modal, 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  TouchableWithoutFeedback,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/color';
import { fonts } from '../constants/font';

const REASONS = [
  'Spam',
  'Nudity or sexual activity',
  'Hate speech or symbols',
  'Violence or dangerous organizations',
  'Bullying or harassment',
  'False information',
  'Something else'
];

export const ReportModal = ({ visible, onClose }) => {
  const [selectedReason, setSelectedReason] = useState(null);
  const [personalReason, setPersonalReason] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleClose = () => {
    setSelectedReason(null);
    setPersonalReason('');
    setIsSubmitted(false);
    onClose();
  };

  const handleSubmit = () => {
    if (!selectedReason) {
      Alert.alert("Select a reason", "Please select a reason for reporting this post.");
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <TouchableWithoutFeedback onPress={handleClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <KeyboardAvoidingView 
              behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
              style={styles.keyboardContainer}
            >
              <View style={styles.bottomSheet}>
                <View style={styles.header}>
                  <Text style={styles.headerTitle}>{isSubmitted ? "Report Submitted" : "Report"}</Text>
                  <TouchableOpacity onPress={handleClose} style={styles.closeBtn}>
                    <Ionicons name="close" size={24} color={colors.description} />
                  </TouchableOpacity>
                </View>

                {isSubmitted ? (
                  <View style={styles.successContainer}>
                    <Ionicons name="checkmark-circle" size={80} color={colors.primary} />
                    <Text style={styles.successTitle}>Thank You</Text>
                    <Text style={styles.successText}>We have received your report and will review this post to ensure it complies with our community guidelines.</Text>
                    
                    <TouchableOpacity style={[styles.submitButton, { width: '100%' }]} onPress={handleClose}>
                      <Text style={styles.submitButtonText}>Done</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <ScrollView contentContainerStyle={styles.content} bounces={false} style={{ flexShrink: 1 }}>
                    <Text style={styles.subtext}>Why are you reporting this post?</Text>
                    
                    {REASONS.map((reason, index) => (
                      <TouchableOpacity 
                        key={index} 
                        style={styles.reasonRow}
                        onPress={() => setSelectedReason(reason)}
                        activeOpacity={0.7}
                      >
                        <Text style={styles.reasonText}>{reason}</Text>
                        <View style={[
                          styles.radioCircle, 
                          selectedReason === reason && styles.radioCircleSelected
                        ]}>
                          {selectedReason === reason && <View style={styles.radioInner} />}
                        </View>
                      </TouchableOpacity>
                    ))}

                    {selectedReason === 'Something else' && (
                      <TextInput
                        style={styles.textInput}
                        placeholder="Please provide more details..."
                        placeholderTextColor={colors.description}
                        value={personalReason}
                        onChangeText={setPersonalReason}
                        multiline
                        numberOfLines={4}
                        textAlignVertical="top"
                      />
                    )}
                    
                    <TouchableOpacity 
                      style={[styles.submitButton, !selectedReason && styles.submitButtonDisabled]} 
                      onPress={handleSubmit}
                      disabled={!selectedReason}
                    >
                      <Text style={styles.submitButtonText}>Submit Report</Text>
                    </TouchableOpacity>
                  </ScrollView>
                )}
              </View>
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.6)', 
    justifyContent: 'flex-end' 
  },
  keyboardContainer: { 
    width: '100%', 
    maxHeight: '90%',
    flexShrink: 1
  },
  bottomSheet: { 
    backgroundColor: colors.background, 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20, 
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
    flexShrink: 1
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingVertical: 16, 
    borderBottomWidth: 1, 
    borderBottomColor: colors.description  
  },
  headerTitle: { 
    color: colors.description, 
    fontSize: 18, 
    fontFamily: fonts.rubik, 
    fontWeight: 'bold' 
  },
  closeBtn: { 
    position: 'absolute', 
    right: 16 
  },
  content: { 
    padding: 20 
  },
  successContainer: {
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center'
  },
  successTitle: {
    fontSize: 24,
    fontFamily: fonts.rubik, 
    color: colors.description,
    marginTop: 20,
    fontWeight: 'bold'
  },
  successText: {
    fontSize: 16,
    fontFamily: fonts.rubik,
    color: colors.description,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 30,
    lineHeight: 24
  },
  subtext: { 
    color: colors.description, 
    fontSize: 16, 
    fontFamily: fonts.rubik, 
    fontWeight: '600',
    marginBottom: 20 
  },
  reasonRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 14, 
    borderBottomWidth: 1, 
    borderBottomColor: colors.description  
  },
  reasonText: { 
    color: colors.description, 
    fontSize: 15, 
    fontFamily: fonts.rubik 
  },
  radioCircle: { 
    height: 20, 
    width: 20, 
    borderRadius: 10, 
    borderWidth: 2, 
    borderColor: colors.description, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  radioCircleSelected: { 
    borderColor: colors.primary 
  },
  radioInner: { 
    height: 10, 
    width: 10, 
    borderRadius: 5, 
    backgroundColor: colors.primary 
  },
  textInput: { 
    backgroundColor: colors.white, 
    color: colors.description, 
    borderRadius: 8, 
    padding: 12, 
    marginTop: 16, 
    height: 100, 
    fontFamily: fonts.rubik, 
    borderWidth: 1, 
    borderColor: colors.description  
  },
  submitButton: { 
    backgroundColor: colors.primary, 
    borderRadius: 8, 
    paddingVertical: 14, 
    alignItems: 'center', 
    marginTop: 24,
    marginBottom: 10
  },
  submitButtonDisabled: { 
    opacity: 0.5 
  },
  submitButtonText: { 
    color: '#FFF', 
    fontSize: 16, 
    fontFamily: fonts.rubik, 
    fontWeight: 'bold' 
  }
});
