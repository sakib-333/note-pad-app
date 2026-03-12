import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { TouchableOpacity } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();



  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: true,
        tabBarButton: HapticTab,
        tabBarStyle: {display: 'none'}
      }}>
        <Tabs.Screen name="index" options={{ title: 'Notes', headerLeft: () => (
          <TouchableOpacity>
            <MaterialIcons name="menu" size={32} color="black" />
          </TouchableOpacity>
        )
      }}/>
    </Tabs>
  );
}
