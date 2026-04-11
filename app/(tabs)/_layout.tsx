// app/(tabs)/_layout.tsx
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { DrawerContentScrollView, type DrawerContentComponentProps } from '@react-navigation/drawer';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import { t } from 'i18next';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import AddNewCategoryModal from '../../components/add-new-category-modal';
import SidebarNavItem from '../../components/sidebar-nav-item';
import { addCategory } from '../redux/features/categories/categoriesSlice';
import { toggleViewMode } from '../redux/features/notes/notesSlice';
import { RootState } from '../redux/store';

export const colorPalate: Record<number, string> = {
  0: '#f00',
  1: '#0f0',
  2: '#00f',
  3: '#0ff',
  4: '#f0f',
};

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
  const { t } = useTranslation();
  const [isModalVisible, setModalVisible] = useState(false);
  const dispatch = useDispatch();

  const notes = useSelector((state: RootState) => state.notes.notes);
  const categories = useSelector((state: RootState) => state.categories.categories);

  const totalNotes = useMemo(() => notes.length, [notes]);
  const favoriteNotes = useMemo(() => notes.filter((n) => n.isFavourite).length, [notes]);

  const categoriesWithCounts = useMemo(() => {
    return categories.map((category, index) => ({
      ...category,
      count: notes.filter((n) => n.categoryId === category.id).length,
      color: colorPalate[index % 5]
    }));
  }, [categories, notes]);

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerTitle}>Note</Text>
      </View>

      <View>
        <SidebarNavItem
          icon="description"
          label={t('all_notes')}
          count={totalNotes}
          onPress={() => props.navigation.navigate('index')}
          showBorder
        />

        <SidebarNavItem
          icon="star"
          label={t('favourites')}
          count={favoriteNotes}
          iconColor="#f1c40f"
          onPress={() => { }}
        />
      </View>

      <View style={styles.divider} />

      <View style={styles.sectionContainer}>
        <Text style={styles.sectionHeader}>{t('categories')}</Text>
        <TouchableOpacity onPress={() => props.navigation.navigate('edit-categories')}>
          <Text style={styles.editButton}>{t('edit')}</Text>
        </TouchableOpacity>
      </View>

      {categoriesWithCounts.map((category) => (
        <SidebarNavItem
          key={category.id}
          icon="category"
          iconColor={category.color}
          label={category.name}
          count={category.count}
          onPress={() => { }}
          showBorder={true}
        />
      ))}

      {/* No category notes */}
      <SidebarNavItem
        icon="shape-outline"
        iconColor="#000"
        label={t('no_category')}
        count={notes.filter((n) => !n.categoryId).length}
        onPress={() => { }}
        showBorder={true}
        iconType="MaterialCommunityIcons"
      />

      {/* Create New Category */}
      <SidebarNavItem
        icon="add"
        iconColor="#555"
        label={t('new_category')}
        onPress={() => setModalVisible(true)}
        hideCount
      />

      <View style={styles.divider} />
      <SidebarNavItem
        icon="settings"
        label={t('settings')}
        onPress={() => props.navigation.navigate('settings')}
        style={{ paddingLeft: 0 }}
      />


      <AddNewCategoryModal
        visible={isModalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={(name) => dispatch(addCategory({ name }))}
        existingCategories={categories.map(c => c.name)}
      />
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
          title: t('all_notes'),
          headerShadowVisible: false,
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
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContainer: {
    position: 'absolute',
    top: 50,
    right: 10,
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

  countBadge: {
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
  },
  sectionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 15,
    marginTop: 10,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#888',
  },
  editButton: {
    color: '#007AFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

});