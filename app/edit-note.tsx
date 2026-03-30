import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useLayoutEffect, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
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
  const [past, setPast] = useState<string[]>([]);
  const [future, setFuture] = useState<string[]>([]);
  const [isEditing, setIsEditing] = useState(!existingNote);

  const canUndo = past.length > 0;
  const canRedo = future.length > 0;
  const canSave = noteText.trim() !== '';

  const handleTextChange = useCallback(
    (text: string) => {
      setIsEditing(true);
      setPast((prev) => (text === noteText ? prev : [...prev, noteText]));
      setFuture([]);
      setNoteText(text);
    },
    [noteText]
  );

  const handleUndo = useCallback(() => {
    if (!canUndo) return;

    const previous = past[past.length - 1];
    setPast(past.slice(0, -1));
    setFuture([noteText, ...future]);
    setNoteText(previous);
  }, [canUndo, past, future, noteText]);

  const handleRedo = useCallback(() => {
    if (!canRedo) return;

    const next = future[0];
    setFuture(future.slice(1));
    setPast([...past, noteText]);
    setNoteText(next);
  }, [canRedo, past, future, noteText]);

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
      title: isEditing ? 'Edit note' : 'Note',
      headerRight: () => {
        if (!isEditing) return null;

        return (
          <View style={styles.headerActions}>
            <TouchableOpacity
              disabled={!canUndo}
              onPress={handleUndo}
              style={styles.headerButton}
            >
              <MaterialIcons
                name="undo"
                size={24}
                color={canUndo ? '#000' : '#C7C7CC'}
              />
            </TouchableOpacity>

            <TouchableOpacity
              disabled={!canRedo}
              onPress={handleRedo}
              style={styles.headerButton}
            >
              <MaterialIcons
                name="redo"
                size={24}
                color={canRedo ? '#000' : '#C7C7CC'}
              />
            </TouchableOpacity>

            <TouchableOpacity
              disabled={!canSave}
              onPress={handleSave}
              style={styles.headerButton}
            >
              <MaterialIcons
                name="save"
                size={24}
                color={canSave ? '#000' : '#C7C7CC'}
              />
            </TouchableOpacity>
          </View>
        );
      },
    });
  }, [navigation, isEditing, handleUndo, handleRedo, handleSave, canUndo, canRedo, canSave]);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="interactive"
          >
            <TextInput
              style={styles.input}
              placeholder="Write your note here..."
              placeholderTextColor="#888"
              value={noteText}
              onChangeText={handleTextChange}
              onFocus={() => setIsEditing(true)}
              multiline
              scrollEnabled
              textAlignVertical="top"
            />
          </ScrollView>
        </TouchableWithoutFeedback>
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
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 16,
  },
  input: {
    minHeight: 300,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    textAlignVertical: 'top',
    paddingBottom: 64,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  headerButton: {
    marginLeft: 16,
  },
});