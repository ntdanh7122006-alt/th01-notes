import React from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';

import NoteCard from '../components/NoteCard';

export default function NotesListScreen({
  notes,
  onAdd,
  onSelect,
  onDelete,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>My Notes</Text>
        <Text style={styles.subtitle}>
          Quản lý ghi chú của bạn
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Danh sách ghi chú ({notes.length})
        </Text>

        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NoteCard
              note={item}
              onPress={() => onSelect(item)}
              onDelete={() => onDelete(item.id)}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Chưa có ghi chú nào. Hãy tạo ghi chú mới!
            </Text>
          }
          showsVerticalScrollIndicator={false}
        />
      </View>

      <Pressable style={styles.addButton} onPress={onAdd}>
        <Text style={styles.addButtonText}>
          + Thêm ghi chú
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 55,
  },
  header: {
    backgroundColor: '#4F46E5',
    padding: 24,
    borderRadius: 18,
    marginBottom: 25,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#E0E7FF',
    marginTop: 7,
    fontSize: 14,
  },
  section: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#252B48',
    marginBottom: 15,
  },
  empty: {
    textAlign: 'center',
    color: '#858BA0',
    marginTop: 40,
    fontSize: 15,
  },
  addButton: {
    backgroundColor: '#4F46E5',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 10,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});