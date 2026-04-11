import type { Category } from '@/app/types/note';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface CategoriesState {
    categories: Category[];
}

const initialState: CategoriesState = {
    categories: [
        { id: '1', name: 'Work' },
        { id: '2', name: 'Personal' },
        { id: '3', name: 'Study' },
        { id: '4', name: 'Reminders' },
        { id: '5', name: 'Ideas' },
        { id: '6', name: 'No Category' },
    ],
};

export const categoriesSlice = createSlice({
    name: 'categories',
    initialState,
    reducers: {
        addCategory: (state, action: PayloadAction<Omit<Category, 'id'>>) => {
            state.categories.push({
                ...action.payload,
                id: Date.now().toString(),
            });
        },
        updateCategory: (state, action: PayloadAction<Category>) => {
            const index = state.categories.findIndex((c) => c.id === action.payload.id);
            if (index !== -1) {
                state.categories[index] = action.payload;
            }
        },
        deleteCategory: (state, action: PayloadAction<string>) => {
            state.categories = state.categories.filter((c) => c.id !== action.payload);
        },
        setCategories: (state, action: PayloadAction<Category[]>) => {
            state.categories = action.payload;
        },
    },
});

export const {
    addCategory,
    updateCategory,
    deleteCategory,
    setCategories,
} = categoriesSlice.actions;

export default categoriesSlice.reducer;
