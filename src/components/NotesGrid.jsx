import NoteCard from './NoteCard';

const NotesGrid = ({ notes, onNoteClick, onDelete }) => {
  if (notes.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          No notes found. Create your first note!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onNoteClick={onNoteClick}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default NotesGrid;

