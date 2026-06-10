import { Drawer } from 'expo-router/drawer';
import CustomDrawerContent from '../../components/CustomDrawerContent';
import { colors } from '../../constants/color';

export default function MainLayout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: '75%',
          backgroundColor: colors.background,
        },
      }}
    >
      <Drawer.Screen 
        name="(tabs)" 
        options={{ drawerLabel: 'Main' }} 
      />
    </Drawer>
  );
}
