import { useState, useEffect } from 'react';
import { initializeNotes, saveNotesToStorage, getNotesFromStorage } from '../utils/storage';
import { filterNotesByCategory, generateUniqueTitle } from '../utils/noteHelpers';

export const useNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNotes = async () => {
      setLoading(true);
      const initialNotes = await initializeNotes();
      setNotes(initialNotes);
      setLoading(false);
    };

    loadNotes();
  }, []);

  const addNote = (noteData) => {
    const uniqueTitle = generateUniqueTitle(notes, noteData.title, noteData.category);
    const newNote = {
      ...noteData,
      title: uniqueTitle,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };

    const updatedNotes = [...notes, newNote];
    setNotes(updatedNotes);
    saveNotesToStorage(updatedNotes);
    return newNote;
  };

  const updateNote = (noteData) => {
    const uniqueTitle = generateUniqueTitle(
      notes,
      noteData.title,
      noteData.category,
      noteData.id
    );
    const updatedNote = { ...noteData, title: uniqueTitle };

    const updatedNotes = notes.map((note) =>
      note.id === noteData.id ? updatedNote : note
    );
    setNotes(updatedNotes);
    saveNotesToStorage(updatedNotes);
    return updatedNote;
  };

  const deleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
    saveNotesToStorage(updatedNotes);
  };

  const getFilteredNotes = (category) => {
    return filterNotesByCategory(notes, category);
  };

  return {
    notes,
    loading,
    addNote,
    updateNote,
    deleteNote,
    getFilteredNotes,
  };
};

