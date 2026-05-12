import { useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import FoodCard from '../components/FoodCard';
import EmptyState from '../components/EmptyState';
import { getFoods } from '../services/db';
import Loader from '../components/Loader';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  
  const [allFoods, setAllFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {
      setLoading(true);
      const foods = await getFoods();
      setAllFoods(foods);
      setLoading(false);
    };
    fetchFoods();
  }, []);

  let results = allFoods;
  
  if (query) {
    results = allFoods.filter(f => 
      f.name.toLowerCase().includes(query.toLowerCase()) || 
      (f.restaurant || '').toLowerCase().includes(query.toLowerCase())
    );
  } else if (category) {
    results = allFoods.filter(f => f.category === category);
  }

  if (loading) return <Loader />;

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto mb-12">
          <SearchBar placeholder="Search for food, restaurants, or categories..." />
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            {query ? `Search results for "${query}"` : category ? `${category} Category` : 'Explore All Food'}
          </h2>
          <p className="text-gray-500">{results.length} results found</p>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map(food => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        ) : (
          <EmptyState 
            icon="search"
            title="No results found" 
            description={`We couldn't find any results for your search. Try different keywords or check out our popular items.`}
            actionText="Go to Home"
            actionLink="/"
          />
        )}
      </div>
    </div>
  );
};

export default Search;
