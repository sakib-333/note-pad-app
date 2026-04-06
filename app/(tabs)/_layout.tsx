// app/(tabs)/_layout.tsx
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { toggleViewMode } from '../redux/features/notes/notesSlice';
import { RootState } from '../redux/store';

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

function HeaderRightMenu() {
  const [visible, setVisible] = React.useState(false);
  const dispatch = useDispatch();
  const viewMode = useSelector((state: RootState) => state.notes.viewMode);

  return (
    <View style={{ marginRight: 12 }}>
      <TouchableOpacity onPress={() => setVisible(true)}>
        <MaterialIcons name="more-vert" size={28} color="black" />
      </TouchableOpacity>

      <Modal
        transparent
        visible={visible}
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.menuContainer}>
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  dispatch(toggleViewMode());
                  setVisible(false);
                }}
              >
                <MaterialIcons
                  name={viewMode === 'list' ? 'grid-view' : 'view-list'}
                  size={20}
                  color="black"
                />
                <Text style={styles.menuText}>
                  {viewMode === 'list' ? 'Grid View' : 'List View'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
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
          title: 'All Notes',
          headerLeft: () => <MenuButton />,
          headerRight: () => <HeaderRightMenu />,
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  menuContainer: {
    marginTop: 50,
    marginRight: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    minWidth: 140,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  menuText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
  },
});