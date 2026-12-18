import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { AppProvider } from './AppContext';
import HomeTab from './HomeTab';
import ProfileTab from './ProfileTab';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#1a1a2e' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: '700' },
            tabBarActiveTintColor: '#3498db',
            tabBarInactiveTintColor: '#aaa',
            tabBarStyle: { backgroundColor: '#fff' },
          }}
        >
          <Tab.Screen
            name="Spots"
            component={HomeTab}
            options={{ title: '🅿️ ParkEasy', tabBarLabel: '🅿️ Spots' }}
          />
          <Tab.Screen
            name="Booking"
            component={ProfileTab}
            options={{ title: '🎫 My Booking', tabBarLabel: '🎫 My Booking' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}
