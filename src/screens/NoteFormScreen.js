import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

export default function NoteFormScreen({
  note,
  onBack,
  onSave,
}) {
  const [title, setTitle] = useState(note ? note.title : '');
  const [content, setContent] = useState(
    note ? note.content : ''
  );

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập tiêu đề!');
      return;
    }

    if (!content.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập nội dung!');
      return;
    }

    onSave({
      title: title.trim(),
      content: content.trim(),
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Pressable onPress={onBack}>
          <Text style={styles.back}>‹ Quay lại</Text>
        </Pressable>

        <Text style={styles.heading}>
          {note ? 'Sửa ghi chú' : 'Tạo ghi chú mới'}
        </Text>

        <Text style={styles.label}>Tiêu đề ghi chú</Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tiêu đề..."
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Nội dung ghi chú</Text>

        <TextInput
          style={[styles.input, styles.contentInput]}
          placeholder="Nhập nội dung..."
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        <Pressable style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveText}>
            {note ? 'Lưu thay đổi' : 'Thêm ghi chú'}
          </Text>
        </Pressable>

        <Pressable style={styles.cancelButton} onPress={onBack}>
          <Text style={styles.cancelText}>Hủy</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 55,
  },
  back: {
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: 'bold',
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#252B48',
    marginTop: 25,
    marginBottom: 30,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#252B48',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E3EF',
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
    marginBottom: 22,
  },
  contentInput: {
    height: 180,
  },
  saveButton: {
    backgroundColor: '#4F46E5',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: 16,
    alignItems: 'center',
  },
  cancelText: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 15,
  },
});