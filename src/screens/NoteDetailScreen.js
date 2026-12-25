import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function NoteDetailScreen({
  note,
  onBack,
  onEdit,
  onDelete,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Text style={styles.back}>‹ Quay lại</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Chi tiết ghi chú</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>TIÊU ĐỀ</Text>
          <Text style={styles.title}>{note.title}</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>NỘI DUNG</Text>
          <Text style={styles.description}>{note.content}</Text>
        </View>
      </ScrollView>

      <View style={styles.actions}>
        <Pressable style={styles.editButton} onPress={onEdit}>
          <Text style={styles.buttonText}>Chỉnh sửa</Text>
        </Pressable>

        <Pressable style={styles.deleteButton} onPress={onDelete}>
          <Text style={styles.buttonText}>Xóa ghi chú</Text>
        </Pressable>
      </View>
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
    marginBottom: 25,
  },
  back: {
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#252B48',
    marginTop: 20,
  },
  content: {
    flex: 1,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 16,
    elevation: 2,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#858BA0',
    marginBottom: 10,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#252B48',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 20,
  },
  description: {
    fontSize: 16,
    color: '#50566D',
    lineHeight: 26,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 10,
  },
  editButton: {
    flex: 1,
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#DC2626',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});