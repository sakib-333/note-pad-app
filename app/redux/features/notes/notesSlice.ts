import type { Note } from '@/app/types/note';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface NotesState {
  notes: Note[];
  viewMode: 'list' | 'grid';
}

const initialState: NotesState = {
  notes: [],
  viewMode: 'list',
};

export const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    addNote: (state, action: PayloadAction<Omit<Note, 'id' | 'updatedAt'>>) => {
      const now = Date.now();
      state.notes.push({
        ...action.payload,
        id: now.toString(),
        updatedAt: now,
      });
    },
    updateNote: (state, action: PayloadAction<Partial<Note> & { id: string }>) => {
      const index = state.notes.findIndex((n) => n.id === action.payload.id);
      if (index !== -1) {
        state.notes[index] = {
          ...state.notes[index],
          ...action.payload,
          updatedAt: Date.now(),
        };
      }
    },
    deleteNote: (state, action: PayloadAction<string>) => {
      state.notes = state.notes.filter((n) => n.id !== action.payload);
    },
    setNotes: (state, action: PayloadAction<Note[]>) => {
      state.notes = action.payload;
    },
    toggleViewMode: (state) => {
      state.viewMode = state.viewMode === 'list' ? 'grid' : 'list';
    },
    clearCategoryFromNotes: (state, action: PayloadAction<string>) => {
      state.notes = state.notes.map((n) =>
        n.categoryId === action.payload ? { ...n, categoryId: null } : n
      );
    },
  },
});

export const { addNote, updateNote, deleteNote, setNotes, toggleViewMode, clearCategoryFromNotes } = notesSlice.actions;
export default notesSlice.reducer;
