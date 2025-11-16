# Responsive_Notes_App

# Notes Management Web Application

A modern, responsive Notes Management Web Application similar to Evernote or Apple Notes. Built with React, Tailwind CSS, and date-fns.

## Features

### ✨ Core Functionality

- **Create Notes**: Add new notes with title, description, and category
- **Edit Notes**: Click on any note to edit its content
- **Delete Notes**: Remove notes with confirmation dialog
- **Category Filtering**: Filter notes by category (All Notes, Work, Personal, Ideas)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode Support**: Automatic dark mode based on system preferences

### 🎯 Advanced Features

- **Duplicate Title Detection**: Automatically detects and marks duplicate titles within the same category
- **Auto-numbering**: Automatically appends numbers (1), (2), etc. to duplicate titles
- **LocalStorage Persistence**: All notes are saved to browser's localStorage
- **Initial Data Loading**: Loads initial notes from `public/notes.json`
- **Clean UI/UX**: Modern, intuitive interface with smooth transitions

## Project Structure

```
notes_app/
├── public/
│   ├── notes.json          # Initial notes data
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx     # Category sidebar navigation
│   │   ├── NoteCard.jsx    # Individual note card component
│   │   ├── NoteForm.jsx    # Modal form for creating/editing notes
│   │   └── NotesGrid.jsx   # Grid layout for displaying notes
│   ├── constants/
│   │   └── categories.js   # Available note categories
│   ├── hooks/
│   │   └── useNotes.js     # Custom hook for notes management
│   ├── utils/
│   │   ├── storage.js      # LocalStorage utilities
│   │   └── noteHelpers.js  # Helper functions for note operations
│   ├── App.jsx             # Main application component
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles with Tailwind
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── vite.config.js          # Vite configuration
└── package.json            # Project dependencies
```

## Getting Started

### Prerequisites

- Node.js (v20.11.1 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd notes_app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

### Creating a Note

1. Click the **"+ Create Note"** button in the top right
2. Fill in the note title (required)
3. Add a description (optional)
4. Select a category
5. Click **"Create"** to save

### Editing a Note

1. Click on any note card to open it in edit mode
2. Modify the title, description, or category
3. Click **"Update"** to save changes

### Deleting a Note

1. Click the delete icon (trash) on any note card
2. Confirm the deletion in the dialog

### Filtering Notes

- Click on any category in the sidebar to filter notes
- Select **"All Notes"** to view all notes

### Duplicate Title Handling

- If you create a note with the same title in the same category, the system will:
  - Automatically append a number: `(1)`, `(2)`, etc.
  - Show a "Duplicate Title" badge on notes that have duplicates

## Technologies Used

- **React 19.2.0**: UI library
- **Vite 7.2.2**: Build tool and development server
- **Tailwind CSS 4.1.17**: Utility-first CSS framework
- **date-fns 4.1.0**: Date formatting library
- **PostCSS & Autoprefixer**: CSS processing

## Data Persistence

- Notes are automatically saved to `localStorage` when created, updated, or deleted
- On first load, the app reads from `public/notes.json`
- Subsequent loads use data from `localStorage`
- To reset to initial data, clear your browser's localStorage

## Component Architecture

### Components

- **Sidebar**: Displays categories and handles category selection
- **NoteCard**: Displays individual note with title, description, category, and timestamp
- **NoteForm**: Modal form for creating and editing notes
- **NotesGrid**: Responsive grid layout for displaying note cards

### Custom Hooks

- **useNotes**: Manages notes state, CRUD operations, and localStorage synchronization

### Utilities

- **storage.js**: Handles localStorage operations and initial data loading
- **noteHelpers.js**: Provides helper functions for duplicate detection, filtering, and title generation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

Potential improvements for future versions:

- Search functionality
- Rich text editing
- Note tags
- Export/Import notes
- Note archiving
- Color coding
- Note templates
- Keyboard shortcuts

## License

This project is open source and available for personal and educational use.

## Author

Built as a demonstration project showcasing modern React development practices.
