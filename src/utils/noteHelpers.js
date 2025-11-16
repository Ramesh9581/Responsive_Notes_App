export const checkDuplicateTitle = (notes, title, category, excludeId = null) => {
  return notes.some(
    (note) =>
      note.title === title &&
      note.category === category &&
      note.id !== excludeId
  );
};

export const generateUniqueTitle = (notes, title, category, excludeId = null) => {
  if (!checkDuplicateTitle(notes, title, category, excludeId)) {
    return title;
  }

  let counter = 1;
  let newTitle = `${title} (${counter})`;

  while (checkDuplicateTitle(notes, newTitle, category, excludeId)) {
    counter++;
    newTitle = `${title} (${counter})`;
  }

  return newTitle;
};

export const getCategories = (notes) => {
  const categories = ['All Notes', ...new Set(notes.map((note) => note.category))];
  return categories;
};

export const filterNotesByCategory = (notes, category) => {
  if (category === 'All Notes') {
    return notes;
  }
  return notes.filter((note) => note.category === category);
};

