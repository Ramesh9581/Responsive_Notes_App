import { useState } from 'react';
import Sidebar from './components/Sidebar';
import NotesGrid from './components/NotesGrid';
import NoteForm from './components/NoteForm';
import { useNotes } from './hooks/useNotes';
import { CATEGORIES } from './constants/categories';
import { checkDuplicateTitle } from './utils/noteHelpers';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All Notes');
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const { notes, loading, addNote, updateNote, deleteNote, getFilteredNotes } = useNotes();

  const filteredNotes = getFilteredNotes(selectedCategory);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const handleCreateNote = () => {
    setEditingNote(null);
    setShowForm(true);
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const handleSaveNote = (noteData) => {
    if (editingNote) {
      updateNote(noteData);
    } else {
      addNote(noteData);
    }
    setShowForm(false);
    setEditingNote(null);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingNote(null);
  };

  const handleDeleteNote = (id) => {
    deleteNote(id);
  };

  const notesWithDuplicates = filteredNotes.map((note) => {
    const isDuplicate = checkDuplicateTitle(notes, note.title, note.category, note.id);
    return { ...note, isDuplicate };
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600 dark:text-gray-400">Loading notes...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="flex flex-col md:flex-row">
        <Sidebar
          selectedCategory={selectedCategory}
          onCategorySelect={handleCategorySelect}
        />
        
        <main className="flex-1 p-4 md:p-6">
          <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
              Responsive Notes App
            </h1>
            <button
              onClick={handleCreateNote}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors font-medium"
            >
              + Create Note
            </button>
          </div>

          <NotesGrid
            notes={notesWithDuplicates}
            onNoteClick={handleEditNote}
            onDelete={handleDeleteNote}
          />
        </main>
      </div>

      {showForm && (
        <NoteForm
          note={editingNote}
          onSave={handleSaveNote}
          onCancel={handleCancelForm}
        />
      )}
    </div>
  );
}

export default App;
