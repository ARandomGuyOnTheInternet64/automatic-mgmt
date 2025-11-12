// client/app/stack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './index';
import OTPScreen from './otp';
import MenuScreen from './menu';
import TableBillingScreen from './tablebill'

export type RootStackParamList = {
  Home: undefined;
  OTP: undefined;
  Menu: undefined;
  Tables: undefined;
  Billing: undefined;
  Tabs: undefined
  TablesBill: undefined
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
      name="TablesBill"
      component={TableBillingScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

export default AppStack;
