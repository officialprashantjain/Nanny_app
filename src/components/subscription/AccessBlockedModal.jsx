import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/src/constants/colors';
import { Fonts } from '@/src/constants/fonts';

const { width } = Dimensions.get('window');

const AccessBlockedModal = ({ visible, onClose, requiredPlans = [] }) => {
  const handlePurchase = () => {
    onClose();
    
    // Determine the highest tier required to suggest
    const hasPremium = requiredPlans.some(p => {
      const name = typeof p === 'string' ? p : p?.name;
      return name?.toLowerCase() === 'premium';
    });
    
    const hasPro = requiredPlans.some(p => {
      const name = typeof p === 'string' ? p : p?.name;
      return name?.toLowerCase() === 'pro';
    });

    if (hasPremium) {
      // The user's existing code maps PREMIUM to the 'pro.jsx' file (likely a naming mismatch in their routes)
      router.push('/(main)/menu_drawer/profile/subscription/pro');
    } else if (hasPro) {
      // The user's existing code maps PRO to the 'premium.jsx' file
      router.push('/(main)/menu_drawer/profile/subscription/premium');
    } else {
      // Fallback to the main subscription listing
      router.push('/(main)/menu_drawer/profile/subscription');
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <BlurView intensity={20} style={StyleSheet.absoluteFill} tint="dark" />
        
        <View style={styles.modalView}>
          <View style={styles.iconContainer}>
            <Ionicons name="lock-closed" size={50} color={Colors.primary} />
          </View>
          
          <Text style={styles.modalTitle}>Exclusive Content</Text>
          <Text style={styles.modalText}>
            This content is part of our {requiredPlans.map(p => (typeof p === 'string' ? p : p?.name) || 'Premium').join(' & ')} specialized program. 
            Upgrade your plan to unlock full access and start your child's journey today!
          </Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.buttonClose]}
              onPress={onClose}
            >
              <Text style={styles.textStyleClose}>Maybe Later</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.button, styles.buttonPurchase]}
              onPress={handlePurchase}
            >
              <Text style={styles.textStylePurchase}>Purchase Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  modalView: {
    width: width * 0.85,
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontFamily: Fonts.bold,
    color: '#111827',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
    fontFamily: Fonts.regular,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  button: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonClose: {
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  buttonPurchase: {
    backgroundColor: Colors.primary,
  },
  textStyleClose: {
    color: '#4B5563',
    fontWeight: '700',
    fontSize: 15,
    fontFamily: Fonts.regular,
  },
  textStylePurchase: {
    color: 'white',
    fontWeight: '700',
    fontSize: 15,
    fontFamily: Fonts.regular,
  },
});

export default AccessBlockedModal;
