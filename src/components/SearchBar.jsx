import { Search, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchBar = ({ onSearch, placeholder = "Search for food or restaurants..." }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    } else {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full pl-12 pr-14 py-3.5 bg-white border-0 ring-1 ring-gray-100 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500 shadow-sm transition-all text-base"
        placeholder={placeholder}
      />
      <button 
        type="button"
        className="absolute inset-y-2 right-2 p-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-xl transition-colors"
      >
        <SlidersHorizontal className="h-5 w-5" />
      </button>
    </form>
  );
};

export default SearchBar;
