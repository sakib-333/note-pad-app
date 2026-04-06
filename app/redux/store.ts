import categoriesReducer from '@/app/redux/features/categories/categoriesSlice';
import notesReducer from '@/app/redux/features/notes/notesSlice';
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    notes: notesReducer,
    categories: categoriesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
