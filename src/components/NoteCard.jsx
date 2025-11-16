import { format } from 'date-fns';

const NoteCard = ({ note, onNoteClick, onDelete }) => {
  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this note?')) {
      onDelete(note.id);
    }
  };

  return (
    <div
      onClick={() => onNoteClick(note)}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700"
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 truncate">
            {note.title}
          </h3>
          {note.isDuplicate && (
            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 whitespace-nowrap">
              Duplicate Title
            </span>
          )}
        </div>
        <button
          onClick={handleDelete}
          className="text-red-500 hover:text-red-700 dark:hover:text-red-400 ml-2"
          aria-label="Delete note"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-3">
        {note.description}
      </p>
      <div className="flex justify-between items-center">
        <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded">
          {note.category}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {format(new Date(note.createdAt), 'MMM d, yyyy')}
        </span>
      </div>
    </div>
  );
};

export default NoteCard;

