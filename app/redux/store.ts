import { configureStore } from '@reduxjs/toolkit';
import notesReducer from '@/app/redux/features/notes/notesSlice';

export const store = configureStore({
  reducer: {
    notes: notesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
