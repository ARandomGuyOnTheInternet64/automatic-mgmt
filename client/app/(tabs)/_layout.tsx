import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TablesScreen from './tables';
import BillingScreen from './billing';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

const AppsTab:React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: '#ff6347',
        tabBarInactiveTintColor: '#555',
        tabBarStyle: { paddingBottom: 4, height: 60 },
      }}
    >
      <Tab.Screen
        name="Tables"
        component={TablesScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="restaurant-outline" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Billing"
        component={BillingScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="card-outline" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

export default AppsTab;
