// app/(tabs)/_layout.tsx
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { DrawerContentScrollView, type DrawerContentComponentProps } from '@react-navigation/drawer';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { toggleViewMode } from '../redux/features/notes/notesSlice';
import { RootState } from '../redux/store';

const colorPalate: Record<number, string> = {
  0: '#f00',
  1: '#0f0',
  2: '#00f',
  3: '#ff0',
  4: '#f0f',
}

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

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const notes = useSelector((state: RootState) => state.notes.notes);
  const categories = useSelector((state: RootState) => state.categories.categories);
  const totalNotes = notes.length;
  const favoriteNotes = notes.filter((n) => n.isFavourite).length;

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerTitle}>Note</Text>
      </View>

      <View style={styles.drawerInfoContainer}>
        <View style={styles.drawerInfoItem}>
          <View style={styles.infoLeft}>
            <MaterialIcons name="description" size={22} color="#555" />
            <Text style={styles.drawerInfoText}>All Notes</Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.drawerInfoCount}>{totalNotes}</Text>
          </View>
        </View>

        <View style={styles.drawerInfoItem}>
          <View style={styles.infoLeft}>
            <MaterialIcons name="star" size={22} color="#f1c40f" />
            <Text style={styles.drawerInfoText}>Favourites</Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.drawerInfoCount}>{favoriteNotes}</Text>
          </View>
        </View>
      </View>

      <View style={styles.divider} />

      {/* <DrawerItemList {...props} /> */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionHeader}>CATEGORIES</Text>
        <TouchableOpacity>
          <Text style={styles.editButton}>EDIT</Text>
        </TouchableOpacity>
      </View>

      {categories.map((category, index) => (
        <TouchableOpacity key={category.id} style={styles.categoryItem}>
          <View style={styles.infoLeft}>
            <MaterialIcons name="category" size={22} color={colorPalate[index % 5]} />
            <Text style={styles.categoryText}>{category.name}</Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.drawerInfoCount}>
              {notes.filter((n) => n.categoryId === category.id).length}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </DrawerContentScrollView>
  );
}

export default function TabLayout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        drawerPosition: 'left',
        drawerStyle: {
          width: 300,
        },
        drawerActiveBackgroundColor: '#f0f0f0',
        drawerActiveTintColor: '#000',
        drawerInactiveTintColor: '#555',
        drawerLabelStyle: {
          fontSize: 16,
          fontWeight: '500',
        },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: 'All Notes',
          drawerLabel: 'Home',
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="home" size={size} color={color} />
          ),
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
  drawerHeader: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 0,
    paddingLeft: 0
  },
  drawerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  drawerInfoContainer: {
    // paddingHorizontal: 15,
    // paddingBottom: 10,
  },
  drawerInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginVertical: 4,
    paddingLeft: 0
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  drawerInfoText: {
    marginLeft: 15,
    fontSize: 16,
    color: '#444',
    fontWeight: '500',
  },
  countBadge: {
    // backgroundColor: '#eee',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 12,
  },
  drawerInfoCount: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
    // marginHorizontal: 15,
  },
  sectionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 15,
    marginTop: 10,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#888',
    marginLeft: 15,
  },
  editButton: {
    color: '#007AFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  categoryText: {
    marginLeft: 15,
    fontSize: 16,
    color: '#444',
    fontWeight: '500',
  },
});