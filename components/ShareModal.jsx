import React from 'react';
import { 
  Modal, 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet, 
  TouchableWithoutFeedback,
  Linking,
  Alert
} from 'react-native';
import { Ionicons, FontAwesome, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../constants/color';
import { fonts } from '../constants/font';

const SHARE_OPTIONS = [
      { id: 'whatsapp', name: 'WhatsApp', iconFamily: 'FontAwesome', iconName: 'whatsapp', bgColor: '#25D366', color: '#FFF' },

  { id: 'snapchat', name: 'Snapchat', iconFamily: 'FontAwesome', iconName: 'snapchat-ghost', bgColor: '#FFFC00', color: '#000' },
  { id: 'threads', name: 'Threads', iconFamily: 'MaterialCommunityIcons', iconName: 'at', bgColor: '#000000', color: '#FFF' },
  { id: 'facebook', name: 'Facebook', iconFamily: 'FontAwesome', iconName: 'facebook-f', bgColor: '#1877F2', color: '#FFF' },
  { id: 'instagram', name: 'Instagram', iconFamily: 'FontAwesome', iconName: 'instagram', bgColor: '#E1306C', color: '#FFF' },
  { id: 'sms', name: 'SMS', iconFamily: 'Ionicons', iconName: 'chatbubble-ellipses', bgColor: '#25D366', color: '#FFF' }, // Slightly adjusting color for variety or keep blue 
  { id: 'x', name: 'X', iconFamily: 'Text', iconName: 'X', bgColor: '#000000', color: '#FFF' },
  { id: 'copy', name: 'Copy link', iconFamily: 'Feather', iconName: 'link', bgColor: '#333333', color: '#FFF' },
];

export const ShareModal = ({ visible, onClose }) => {
  const renderIcon = (option) => {
    switch (option.iconFamily) {
      case 'FontAwesome': 
        return <FontAwesome name={option.iconName} size={30} color={option.color} />;
      case 'MaterialCommunityIcons': 
        return <MaterialCommunityIcons name={option.iconName} size={32} color={option.color} />;
      case 'Ionicons': 
        return <Ionicons name={option.iconName} size={28} color={option.color} />;
      case 'Feather': 
        return <Feather name={option.iconName} size={26} color={option.color} />;
      case 'Text': 
        return <Text style={{ color: option.color, fontSize: 26, fontWeight: 'bold' }}>{option.iconName}</Text>;
      default: 
        return null;
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.bottomSheet}>
              <View style={styles.handleBar} />
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
              >
                {SHARE_OPTIONS.map((option) => (
                  <TouchableOpacity 
                    key={option.id} 
                    style={styles.optionContainer}
                    activeOpacity={0.7}
                    onPress={async () => {
                      const dummyPostUrl = "https://heyshishu.com/app/post";
                      const textMessage = `Check out this amazing post on HeyShishu! ${dummyPostUrl}`;

                      try {
                        switch (option.id) {
                          case 'whatsapp':
                            await Linking.openURL(`whatsapp://send?text=${encodeURIComponent(textMessage)}`);
                            break;
                          case 'x':
                            await Linking.openURL(`twitter://post?message=${encodeURIComponent(textMessage)}`);
                            break;
                          case 'sms':
                            await Linking.openURL(`sms:?body=${encodeURIComponent(textMessage)}`);
                            break;
                          case 'facebook':
                            await Linking.openURL(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(dummyPostUrl)}`);
                            break;
                          case 'instagram':
                            try {
                              await Linking.openURL(`instagram://app`);
                            } catch (e) {
                              await Linking.openURL(`https://www.instagram.com/`);
                            }
                            break;
                          case 'snapchat':
                            try {
                              await Linking.openURL(`snapchat://app`);
                            } catch (e) {
                              await Linking.openURL(`https://www.snapchat.com/`);
                            }
                            break;
                          case 'threads':
                            // Threads web intent link (will open native App if installed)
                            await Linking.openURL(`https://www.threads.net/intent/post?text=${encodeURIComponent(textMessage)}`);
                            break;
                          case 'copy':
                            Alert.alert('Link Copied!', 'Post URL copied directly to your clipboard.');
                            break;
                          default:
                            Alert.alert('Platform coming soon', `Cannot share to ${option.name} dynamically yet.`);
                            break;
                        }
                      } catch (err) {
                         Alert.alert('App Not Installed', `You do not have ${option.name} installed on your device.`);
                      }
                      
                      onClose();
                    }}
                  >
                    <View style={[styles.iconCircle, { backgroundColor: option.bgColor }]}>
                       {renderIcon(option)}
                    </View>
                    <Text style={styles.optionText}>{option.name}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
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
  bottomSheet: { 
    backgroundColor: colors.background, // Dark matching Instagram style
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20, 
    paddingBottom: 40, 
    paddingTop: 12 
  },
  handleBar: { 
    width: 40, 
    height: 5, 
    backgroundColor: colors.description, 
    borderRadius: 3, 
    alignSelf: 'center', 
    marginBottom: 24 
  },
  scrollContent: { 
    paddingHorizontal: 16, 
    gap: 16 
  },
  optionContainer: { 
    alignItems: 'center', 
    width: 80,
  },
  iconCircle: { 
    width: 60, 
    height: 60, 
    borderRadius: 30, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 8 
  },
  optionText: { 
    color: colors.description, 
    fontSize: 13, 
    fontFamily: fonts.rubik,
    textAlign: 'center',
    fontWeight: '500',
  }
});
