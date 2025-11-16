import { CATEGORIES } from '../constants/categories';

const Sidebar = ({ selectedCategory, onCategorySelect }) => {
  return (
    <aside className="w-full md:w-64 bg-gray-50 dark:bg-gray-800 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700 md:min-h-screen p-4">
      <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">Categories</h2>
      <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-x-visible">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => onCategorySelect(category)}
            className={`flex-shrink-0 text-left px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
              selectedCategory === category
                ? 'bg-blue-500 text-white'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {category}
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

