import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';


import type { Note } from '@/app/types/note';
import MaterialIcons from '@expo/vector-icons/build/MaterialIcons';
import { RootState } from '../redux/store';

export default function HomeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { notes, viewMode } = useSelector((state: RootState) => state.notes);
  const [searchQuery, setSearchQuery] = useState('');

  const sortedNotes = [...notes].sort((a, b) => b.updatedAt - a.updatedAt);
  const filteredNotes = sortedNotes.filter((note) =>
    note.note.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderNoteCard = ({ item }: { item: Note }) => {
    const preview =
      item.note.length > 120 ? `${item.note.slice(0, 120)}…` : item.note;

    return (
      <Pressable
        style={({ pressed }) => [
          styles.card,
          viewMode === 'grid' && styles.cardGrid,
          pressed && styles.cardPressed
        ]}
        onPress={() =>
          router.push({ pathname: '/edit-note', params: { id: item.id } })
        }
      >
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardText} numberOfLines={viewMode === 'grid' ? 3 : 1}>
            {preview}
          </Text>
          {item.isFavourite && <Text style={styles.cardFavourite}>★</Text>}
        </View>
        <Text style={styles.cardMeta} numberOfLines={1}>
          {new Date(item.updatedAt).toLocaleDateString()}
        </Text>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'top']}>
      <TextInput
        style={styles.searchInput}
        placeholder={t('search_notes')}
        placeholderTextColor="#999"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      <FlatList
        key={viewMode}
        data={filteredNotes}
        numColumns={viewMode === 'grid' ? 2 : 1}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={renderNoteCard}
        columnWrapperStyle={viewMode === 'grid' ? styles.columnWrapper : null}
        contentContainerStyle={
          sortedNotes.length === 0
            ? styles.listEmptyContainer
            : styles.listContent
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>{t('no_notes_yet')}</Text>
            <Text style={styles.emptySubtitle}>
              {t('tap_new_note')}
            </Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.addButton} onPress={() => router.push('/edit-note')}>
        <MaterialIcons name="add" size={32} color="black" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 0,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 24,
  },
  listEmptyContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardGrid: {
    flex: 1,
    marginHorizontal: 4,
    height: 120,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  cardPressed: {
    opacity: 0.9,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  cardText: {
    flex: 1,
    fontSize: 16,
  },
  cardFavourite: {
    marginLeft: 8,
    fontSize: 16,
    color: '#FFCC00',
  },
  cardMeta: {
    marginTop: 8,
    fontSize: 12,
    color: '#888',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  addButton: {
    position: 'absolute',
    bottom: 40,
    right: 30,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
});
