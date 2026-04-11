import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation, useRouter } from 'expo-router';
import React, { useCallback, useLayoutEffect, useState } from 'react';
import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { colorPalate } from './(tabs)/_layout';
import { setCategories } from './redux/features/categories/categoriesSlice';
import { clearCategoryFromNotes } from './redux/features/notes/notesSlice';
import { RootState } from './redux/store';
import type { Category } from './types/note';

export default function EditCategoriesScreen() {
    const router = useRouter();
    const navigation = useNavigation();
    const dispatch = useDispatch();

    const reduxCategories = useSelector((state: RootState) => state.categories.categories);
    const [categories, setLocalCategories] = useState<Category[]>(reduxCategories);
    const [deletedCategoryIds, setDeletedCategoryIds] = useState<string[]>([]);

    const handleRemoveCategory = (id: string) => {
        setLocalCategories((prev) => prev.filter((c) => c.id !== id));
        setDeletedCategoryIds((prev) => [...prev, id]);
    };

    const handleSave = useCallback(() => {
        // 1. Update categories in Redux
        dispatch(setCategories(categories));

        // 2. Clear category ID from notes for all deleted categories
        deletedCategoryIds.forEach((id) => {
            dispatch(clearCategoryFromNotes(id));
        });

        router.back();
    }, [dispatch, categories, deletedCategoryIds, router]);

    useLayoutEffect(() => {
        navigation.setOptions({
            title: 'Edit Categories',
            headerLeft: () => (
                <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
                    <MaterialIcons name="arrow-back" size={24} color="black" />
                </TouchableOpacity>
            ),
            headerRight: () => (
                <TouchableOpacity onPress={handleSave} style={styles.headerButton}>
                    <MaterialIcons name="check" size={24} color="#007AFF" />
                </TouchableOpacity>
            ),
        });
    }, [navigation, categories, deletedCategoryIds, handleSave, router]);

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={categories}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item, index }) => (
                    <View style={styles.categoryItem}>
                        <View style={styles.categoryInfo}>
                            <MaterialIcons name="category" size={20} color={colorPalate[index]} />
                            <Text style={styles.categoryName}>{item.name}</Text>
                        </View>
                        <TouchableOpacity
                            onPress={() => handleRemoveCategory(item.id)}
                            style={styles.removeButton}
                        >
                            <MaterialIcons name="close" size={20} color="#dc2626" />
                        </TouchableOpacity>
                    </View>
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No categories found.</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    listContent: {
        padding: 16,
    },
    headerButton: {
        marginHorizontal: 12,
    },
    categoryItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#e5e7eb',
    },
    categoryInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    categoryName: {
        fontSize: 16,
        marginLeft: 12,
        color: '#333',
    },
    removeButton: {
        padding: 4,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 40,
    },
    emptyText: {
        color: '#888',
        fontSize: 16,
    },
});
