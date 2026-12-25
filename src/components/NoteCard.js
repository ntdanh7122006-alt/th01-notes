import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

export default function NoteCard({ note, onPress, onDelete }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.content}>
        <Text style={styles.title}>{note.title}</Text>

        <Text style={styles.description} numberOfLines={2}>
          {note.content}
        </Text>
      </View>

      <Pressable
        style={styles.deleteButton}
        onPress={onDelete}
      >
        <Text style={styles.deleteText}>Xóa</Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#252B48',
    marginBottom: 7,
  },
  description: {
    fontSize: 14,
    color: '#777E95',
  },
  deleteButton: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 10,
  },
  deleteText: {
    color: '#DC2626',
    fontWeight: 'bold',
  },
});