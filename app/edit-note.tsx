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

  const handleSave = useCallback(() => {
    const trimmed = noteText.trim();
    if (id && existingNote) {
      dispatch(updateNote({ id, note: trimmed }));
    } else {
      dispatch(
        addNote({ note: trimmed, isFavourite: false, categoryId: null })
      );
    }
    router.back();
  }, [id, existingNote, noteText, dispatch, router]);

  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={{flexDirection: 'row'}}>
          {/* Undo */}
          <TouchableOpacity
            disabled={noteText.trim() === ''}
            style={{ marginRight: 16 }}
          >
            <MaterialIcons name="undo" size={24} />
          </TouchableOpacity>

          {/* Redo */}
          <TouchableOpacity
            disabled={noteText.trim() === ''}
            style={{ marginRight: 16 }}
          >
            <MaterialIcons name="redo" size={24} />
          </TouchableOpacity>

          <TouchableOpacity
            disabled={noteText.trim() === ''}
            onPress={handleSave}
            style={{ marginRight: 16 }}
          >
            <MaterialIcons name="save" size={24} />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, handleSave, noteText]);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        {/* Dismiss keyboard when tapping outside */}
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
              onChangeText={setNoteText}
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
  scrollContainer: {
    flexGrow: 1,
    padding: 16,
  },
  input: {
    minHeight: 300, // important for scrolling behavior
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    textAlignVertical: 'top',
    paddingBottom: 64,
  },
});