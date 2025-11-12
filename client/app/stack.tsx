// client/app/stack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './index';
import OTPScreen from './otp';
import MenuScreen from './menu';
import TablesScreen from './(tabs)/tables';
import BillingScreen from './(tabs)/billing';
import AppsTab from './(tabs)/_layout';

export type RootStackParamList = {
  Home: undefined;
  OTP: undefined;
  Menu: undefined;
  Tables: undefined;
  Billing: undefined;
  Tabs: undefined
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppStack: React.FC = () => (
  <Stack.Navigator initialRouteName="Home">
    <Stack.Screen
      name="Home"
      component={HomeScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="OTP"
      component={OTPScreen}
      options={{ title: 'OTP' }}
    />
    <Stack.Screen
      name="Menu"
      component={MenuScreen}
      options={{ title: 'Menu' }}
    />
    <Stack.Screen
      name="Tables"
      component={TablesScreen}
      options={{ title: 'Tables' }}
    />
    <Stack.Screen
      name="Billing"
      component={BillingScreen}
      options={{ title: 'Billing' }}
    />
    <Stack.Screen
      name="Tabs"
      component={AppsTab}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

export default AppStack;
