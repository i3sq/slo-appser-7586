
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ServersScreen from '../screens/ServersScreen';
import FeedScreen from '../screens/FeedScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function TabsNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="الدردشة" component={ServersScreen} />
      <Tab.Screen name="المنشورات" component={FeedScreen} />
      <Tab.Screen name="حسابي" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
