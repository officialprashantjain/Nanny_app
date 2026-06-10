import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { colors } from '../constants/color';
import { fonts } from '../constants/font';

export default function CustomDrawerContent(props) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
        
        {/* Placeholder Header area for Drawer */}
        <View style={styles.profileSection}>
          <View style={styles.placeholderAvatar} />
          <Text style={styles.nameText}>Nanny Provider</Text>
          <Text style={styles.emailText}>provider@nannyapp.com</Text>
        </View>

        {/* Placeholder Links */}
        <View style={styles.menuLinks}>
          <TouchableOpacity style={styles.linkButton}>
            <Text style={styles.linkText}>Profile Settings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkButton}>
            <Text style={styles.linkText}>Earnings History</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkButton}>
            <Text style={styles.linkText}>Support & Help</Text>
          </TouchableOpacity>
        </View>

      </DrawerContentScrollView>

      {/* Logout button at the bottom */}
      <View style={styles.footerRow}>
        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
  },
  profileSection: {
    paddingHorizontal: 20,
    marginBottom: 40,
    alignItems: 'flex-start',
  },
  placeholderAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.gray,
    marginBottom: 15,
  },
  nameText: {
    fontFamily: fonts.rubikBold,
    fontSize: 18,
    color: colors.primary,
    marginBottom: 4,
  },
  emailText: {
    fontFamily: fonts.rubik,
    fontSize: 14,
    color: colors.description,
  },
  menuLinks: {
    paddingHorizontal: 20,
    gap: 20,
  },
  linkButton: {
    paddingVertical: 10,
  },
  linkText: {
    fontFamily: fonts.rubik,
    fontSize: 16,
    color: colors.description,
  },
  footerRow: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.gray + '50',
    marginBottom: 20,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoutText: {
    fontFamily: fonts.rubikBold,
    fontSize: 16,
    color: colors.error,
  },
});
