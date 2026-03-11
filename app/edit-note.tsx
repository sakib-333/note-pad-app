import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '@/app/redux/hooks';
import { addNote, updateNote } from '@/app/redux/features/notes/notesSlice';

export default function EditNoteScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const dispatch = useAppDispatch();
  const existingNote = useAppSelector((state) =>
    id ? state.notes.notes.find((n) => n.id === id) : undefined
  );

  const [noteText, setNoteText] = useState(existingNote?.note ?? '');

  const handleSave = useCallback(() => {
    const trimmed = noteText.trim();
    if (id && existingNote) {
      dispatch(updateNote({ id, note: trimmed }));
    } else {
      dispatch(addNote({ note: trimmed, isFavourite: false, categoryId: null }));
    }
    router.back();
  }, [id, existingNote, noteText, dispatch, router]);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <TextInput
          style={styles.input}
          placeholder="Note (title / details)"
          placeholderTextColor="#888"
          value={noteText}
          onChangeText={setNoteText}
          multiline
          textAlignVertical="top"
        />
        <Pressable
          style={({ pressed }) => [styles.saveButton, pressed && styles.savePressed]}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Save</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardView: {
    flex: 1,
    padding: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 120,
    marginBottom: 16,
  },
  saveButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  savePressed: {
    opacity: 0.8,
  },
});
