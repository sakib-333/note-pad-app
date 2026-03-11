import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Note } from '@/app/types/note';

export interface NotesState {
  notes: Note[];
}

const initialState: NotesState = {
  notes: [],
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
  },
});

export const { addNote, updateNote, deleteNote, setNotes } = notesSlice.actions;
export default notesSlice.reducer;
