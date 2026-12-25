import React, { useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';

import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

export default function App() {
  const [notes, setNotes] = useState([
    {
      id: '1',
      title: 'Bài tập React Native',
      content: 'Hoàn thành ứng dụng ghi chú TH01.',
    },
    {
      id: '2',
      title: 'Kế hoạch học tập',
      content: 'Ôn tập JavaScript và thực hành Expo.',
    },
  ]);

  const [currentScreen, setCurrentScreen] = useState('list');
  const [selectedNote, setSelectedNote] = useState(null);

  const openDetail = (note) => {
    setSelectedNote(note);
    setCurrentScreen('detail');
  };

  const openAdd = () => {
    setSelectedNote(null);
    setCurrentScreen('form');
  };

  const openEdit = () => {
    setCurrentScreen('form');
  };

  const saveNote = (noteData) => {
    if (selectedNote) {
      setNotes((oldNotes) =>
        oldNotes.map((note) =>
          note.id === selectedNote.id
            ? { ...note, ...noteData }
            : note
        )
      );
    } else {
      const newNote = {
        id: Date.now().toString(),
        ...noteData,
      };

      setNotes((oldNotes) => [newNote, ...oldNotes]);
    }

    setCurrentScreen('list');
    setSelectedNote(null);
  };

  const deleteNote = (id) => {
    setNotes((oldNotes) => oldNotes.filter((note) => note.id !== id));
    setCurrentScreen('list');
    setSelectedNote(null);
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#4F46E5" barStyle="light-content" />

      {currentScreen === 'list' && (
        <NotesListScreen
          notes={notes}
          onAdd={openAdd}
          onSelect={openDetail}
          onDelete={deleteNote}
        />
      )}

      {currentScreen === 'detail' && selectedNote && (
        <NoteDetailScreen
          note={selectedNote}
          onBack={() => setCurrentScreen('list')}
          onEdit={openEdit}
          onDelete={() => deleteNote(selectedNote.id)}
        />
      )}

      {currentScreen === 'form' && (
        <NoteFormScreen
          note={selectedNote}
          onBack={() => setCurrentScreen(
            selectedNote ? 'detail' : 'list'
          )}
          onSave={saveNote}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FC',
  },
});