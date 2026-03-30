import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useLayoutEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { addNote, updateNote } from '@/app/redux/features/notes/notesSlice';
import { useAppDispatch, useAppSelector } from '@/app/redux/hooks';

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

  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity disabled={noteText.trim() === ''} onPress={handleSave} style={{ marginRight: 16 }}>
          <MaterialIcons name="save" size={24} color="#007AFF" />
        </TouchableOpacity>
      ),
    });
  }, [navigation, handleSave]);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <TextInput
          style={styles.input}
          placeholder="Write your note here..."
          placeholderTextColor="#888"
          value={noteText}
          onChangeText={setNoteText}
          multiline
          textAlignVertical="top"
        />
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
    borderRadius: 8,
    padding: 4,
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
