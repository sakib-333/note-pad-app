import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  addNote,
  deleteNote,
  updateNote,
} from '@/app/redux/features/notes/notesSlice';
import { useAppDispatch, useAppSelector } from '@/app/redux/hooks';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function EditNoteScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const dispatch = useAppDispatch();
  const inputRef = useRef<TextInput>(null);

  const existingNote = useAppSelector((state) =>
    id ? state.notes.notes.find((n) => n.id === id) : undefined
  );

  const [noteText, setNoteText] = useState(existingNote?.note ?? '');
  const [past, setPast] = useState<string[]>([]);
  const [future, setFuture] = useState<string[]>([]);
  const [isEditing, setIsEditing] = useState(!existingNote);
  const [isFavourite, setIsFavourite] = useState(existingNote?.isFavourite ?? false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    existingNote?.categoryId ?? null
  );
  const [isCategoryModalVisible, setIsCategoryModalVisible] = useState(false);

  const categories = useAppSelector((state) => state.categories.categories);
  const selectedCategory = categories.find((c) => c.id === selectedCategoryId);

  const canUndo = past.length > 0;
  const canRedo = future.length > 0;
  const canSave = noteText.trim() !== '';

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
    }
  }, [isEditing]);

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
      dispatch(
        updateNote({
          id,
          note: trimmed,
          isFavourite,
          categoryId: selectedCategoryId,
        })
      );
    } else {
      dispatch(
        addNote({
          note: trimmed,
          isFavourite,
          categoryId: selectedCategoryId,
        })
      );
    }

    router.back();
  }, [id, existingNote, noteText, isFavourite, selectedCategoryId, dispatch, router]);

  const handleToggleFavourite = useCallback(() => {
    if (!id) return;

    const nextValue = !isFavourite;
    setIsFavourite(nextValue);

    dispatch(
      updateNote({
        id,
        isFavourite: nextValue,
      })
    );
  }, [id, isFavourite, dispatch]);

  const handleDelete = useCallback(() => {
    if (!id) return;

    Alert.alert(t('delete_note_title'), t('delete_note_body'), [
      {
        text: t('cancel'),
        style: 'cancel',
      },
      {
        text: t('delete'),
        style: 'destructive',
        onPress: () => {
          dispatch(deleteNote(id));
          router.back();
        },
      },
    ]);
  }, [id, dispatch, router]);

  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: isEditing ? t('edit_note') : t('note'),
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
          <View style={styles.screenBody}>
            <ScrollView
              contentContainerStyle={[
                styles.scrollContainer,
                !isEditing && styles.scrollContainerWithBottomBar,
              ]}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="interactive"
            >
              <TouchableOpacity
                style={styles.categoryPicker}
                onPress={() => setIsCategoryModalVisible(true)}
              >
                {/* <MaterialIcons name="category" size={20} color="#666" /> */}
                <MaterialCommunityIcons name="shape-outline" size={20} color="#666" />
                <Text style={styles.categoryPickerText}>
                  {selectedCategory ? selectedCategory.name : 'No category'}
                </Text>
                <MaterialIcons name="arrow-drop-down" size={24} color="#666" />
              </TouchableOpacity>

              <TextInput
                ref={inputRef}
                style={styles.input}
                placeholder={t('write_note')}
                placeholderTextColor="#888"
                value={noteText}
                onChangeText={handleTextChange}
                onFocus={() => setIsEditing(true)}
                multiline
                scrollEnabled
                textAlignVertical="top"
              />
            </ScrollView>

            {!isEditing && (
              <View style={styles.bottomBar}>
                <TouchableOpacity
                  style={styles.bottomButton}
                  onPress={handleToggleFavourite}
                >
                  <MaterialIcons
                    name={isFavourite ? 'star' : 'star-border'}
                    size={22}
                    color={isFavourite ? '#FFD700' : '#000'}
                  />
                  <Text style={styles.bottomButtonText}>{isFavourite ? t('unfavourite') : t('favourite')}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.bottomButton}
                  onPress={handleDelete}
                >
                  <MaterialIcons name="delete" size={22} color="#dc2626" />
                  <Text style={[styles.bottomButtonText, styles.deleteText]}>
                    {t('delete')}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            <Modal
              visible={isCategoryModalVisible}
              transparent
              animationType="fade"
              onRequestClose={() => setIsCategoryModalVisible(false)}
            >
              <TouchableWithoutFeedback onPress={() => setIsCategoryModalVisible(false)}>
                <View style={styles.modalOverlay}>
                  <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>{t('select_category')}</Text>
                    <FlatList
                      data={[{ id: 'none', name: t('no_category') }, ...categories]}
                      keyExtractor={(item) => item.id}
                      renderItem={({ item }) => (
                        <TouchableOpacity
                          style={styles.categoryItem}
                          onPress={() => {
                            setSelectedCategoryId(item.id === 'none' ? null : item.id);
                            setIsCategoryModalVisible(false);
                            setIsEditing(true);
                          }}
                        >
                          <Text
                            style={[
                              styles.categoryItemText,
                              (item.id === selectedCategoryId || (item.id === 'none' && !selectedCategoryId)) &&
                              styles.selectedCategoryItemText,
                            ]}
                          >
                            {item.name}
                          </Text>
                          {(item.id === selectedCategoryId || (item.id === 'none' && !selectedCategoryId)) && (
                            <MaterialIcons name="check" size={20} color="#007AFF" />
                          )}
                        </TouchableOpacity>
                      )}
                    />
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </Modal>
          </View>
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
  screenBody: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 16,
    paddingBottom: 24,
  },
  scrollContainerWithBottomBar: {
    paddingBottom: 110,
  },
  input: {
    minHeight: 300,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    textAlignVertical: 'top',
    paddingBottom: 64,
    // backgroundColor: '#f9fafb',
    color: '#111827',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  headerButton: {
    marginLeft: 16,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
  },
  bottomButton: {
    alignItems: 'center',
  },
  bottomButtonText: {
    fontSize: 8,
    fontWeight: '600',
    color: '#111827',
  },
  deleteText: {
    color: '#dc2626',
  },
  categoryPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 16,
  },
  categoryPickerText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '100%',
    maxHeight: '60%',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e5e7eb',
  },
  categoryItemText: {
    fontSize: 16,
    color: '#374151',
  },
  selectedCategoryItemText: {
    color: '#007AFF',
    fontWeight: '600',
  },
});