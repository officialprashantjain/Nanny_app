import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../constants/color';

export default function MenuDrawerScreen() {
  return (
    <View style={styles.container}>
      <Text>Menu Drawer Screen</Text>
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
});
