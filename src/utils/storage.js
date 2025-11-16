const STORAGE_KEY = 'notes_app_data';

export const getNotesFromStorage = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

export const saveNotesToStorage = (notes) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const initializeNotes = async () => {
  try {
    const storedNotes = getNotesFromStorage();
    
    if (storedNotes.length === 0) {
      const response = await fetch('/notes.json');
      const jsonNotes = await response.json();
      saveNotesToStorage(jsonNotes);
      return jsonNotes;
    }
    
    return storedNotes;
  } catch (error) {
    console.error('Error initializing notes:', error);
    return getNotesFromStorage();
  }
};

