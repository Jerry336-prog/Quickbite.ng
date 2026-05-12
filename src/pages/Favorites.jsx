import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserData, getFoodsByIds } from '../services/db';
import FoodCard from '../components/FoodCard';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';

const Favorites = () => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      if (user?.uid) {
        setLoading(true);
        const userData = await getUserData(user.uid);
        if (userData && userData.favorites) {
          const favoriteFoods = await getFoodsByIds(userData.favorites);
          setFavorites(favoriteFoods);
        }
        setLoading(false);
      }
    };
    fetchFavorites();
  }, [user?.uid]);

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Favorites</h1>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map(food => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      ) : (
        <EmptyState 
          icon="default"
          title="No favorites yet" 
          description="You haven't added any food to your favorites yet. Start exploring and save the ones you love!"
          actionText="Explore Food"
          actionLink="/"
        />
      )}
    </div>
  );
};

export default Favorites;
