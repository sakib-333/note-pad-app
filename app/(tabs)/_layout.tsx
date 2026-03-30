// app/(tabs)/_layout.tsx
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import React from 'react';
import { TouchableOpacity } from 'react-native';

function MenuButton() {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
      style={{ marginLeft: 12 }}
    >
      <MaterialIcons name="menu" size={32} color="black" />
    </TouchableOpacity>
  );
}

export default function TabLayout() {
  return (
    <Drawer
      screenOptions={{
        headerShown: true,
        drawerPosition: 'left',
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: 'Notes',
          headerLeft: () => <MenuButton />,
        }}
      />
    </Drawer>
  );
}