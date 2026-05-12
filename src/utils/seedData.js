import { collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

export const mockFoods = [
  { name: 'Spicy Chicken Burger', restaurant: 'Burger King', restaurantId: 'rest_2', price: 12.99, rating: 4.8, reviews: 124, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80', time: '20-30 min', category: 'Burger', description: 'Our signature crispy chicken patty coated in spicy buffalo sauce.', calories: '650 kcal', ingredients: ['Chicken', 'Bun', 'Sauce'] },
  { name: 'Pepperoni Pizza', restaurant: 'Luigi\'s Pizza', restaurantId: 'rest_4', price: 15.99, rating: 4.7, reviews: 320, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80', time: '30-40 min', category: 'Pizza', description: 'Classic pepperoni pizza with extra cheese.', calories: '850 kcal', ingredients: ['Dough', 'Cheese', 'Pepperoni'] },
  { name: 'Fresh Salmon Sushi', restaurant: 'Sushi Master', restaurantId: 'rest_6', price: 24.50, rating: 4.9, reviews: 89, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80', time: '25-35 min', category: 'Sushi', description: 'Freshly prepared salmon sushi.', calories: '400 kcal', ingredients: ['Rice', 'Salmon', 'Seaweed'] },
  { name: 'Classic Caesar Salad', restaurant: 'Green Life', restaurantId: 'rest_3', price: 9.99, rating: 4.5, reviews: 45, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80', time: '15-20 min', category: 'Salad', description: 'Healthy caesar salad.', calories: '250 kcal', ingredients: ['Lettuce', 'Croutons', 'Dressing'] },
];

export const mockRestaurants = [
  { id: 'rest_1', name: 'The Spice House', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80', categories: ['Indian', 'Curry', 'Spicy'], rating: 4.7, reviews: 320, deliveryTime: '25-40 min', deliveryFee: '$2.99', distance: '2.4 km', about: 'Authentic Indian cuisine.' },
  { id: 'rest_2', name: 'Burger & Co', image: 'https://images.unsplash.com/photo-1466978913421-bac2e5e4d6a4?w=500&q=80', categories: ['Fast Food', 'Burgers', 'American'], rating: 4.5, reviews: 512, deliveryTime: '15-25 min', deliveryFee: '$1.49', distance: '1.2 km', about: 'Best burgers in town.' },
  { id: 'rest_3', name: 'Green Life', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&q=80', categories: ['Healthy', 'Salads', 'Vegan'], rating: 4.9, reviews: 128, deliveryTime: '30-45 min', deliveryFee: 'Free', distance: '3.1 km', about: 'Healthy and organic food.' },
  { id: 'rest_4', name: 'Luigi\'s Pizza', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80', categories: ['Italian', 'Pizza', 'Pasta'], rating: 4.6, reviews: 420, deliveryTime: '35-50 min', deliveryFee: '$3.50', distance: '4.5 km', about: 'Authentic Italian pizza.' },
];

export const seedDatabase = async () => {
  try {
    const foodsSnapshot = await getDocs(collection(db, 'foods'));
    if (foodsSnapshot.empty) {
      console.log('Seeding foods...');
      for (const food of mockFoods) {
        await addDoc(collection(db, 'foods'), food);
      }
    }

    const restaurantsSnapshot = await getDocs(collection(db, 'restaurants'));
    if (restaurantsSnapshot.empty) {
      console.log('Seeding restaurants...');
      for (const restaurant of mockRestaurants) {
        await addDoc(collection(db, 'restaurants'), restaurant);
      }
    }
    console.log('Database seeding complete');
    return true;
  } catch (error) {
    console.error('Error seeding database:', error);
    return false;
  }
};
