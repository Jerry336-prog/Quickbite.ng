import { db } from '../firebase';
import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  query, 
  where, 
  addDoc, 
  updateDoc, 
  setDoc,
  deleteDoc,
  orderBy,
  limit,
  onSnapshot
} from 'firebase/firestore';

// ... (existing code)

export const subscribeUserOrders = (userId, callback) => {
  const q = query(ordersRef, where("userId", "==", userId));
  return onSnapshot(q, (snapshot) => {
    const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const sortedOrders = orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    callback(sortedOrders);
  }, (error) => {
    console.error("Error subscribing to orders:", error);
  });
};

// References
const foodsRef = collection(db, 'foods');
const restaurantsRef = collection(db, 'restaurants');
const ordersRef = collection(db, 'orders');
const usersRef = collection(db, 'users');

// Foods
export const addFood = async (foodData) => {
  try {
    const docRef = await addDoc(foodsRef, {
      ...foodData,
      createdAt: new Date().toISOString()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding food:", error);
    throw error;
  }
};

export const updateFood = async (id, foodData) => {
  try {
    const docRef = doc(db, 'foods', id);
    await updateDoc(docRef, foodData);
    return true;
  } catch (error) {
    console.error("Error updating food:", error);
    throw error;
  }
};

export const deleteFood = async (id) => {
  try {
    const docRef = doc(db, 'foods', id);
    await deleteDoc(docRef);
    return true;
  } catch (error) {
    console.error("Error deleting food:", error);
    throw error;
  }
};

export const getFoods = async (limitCount = null) => {
  try {
    let q = foodsRef;
    const snapshot = await getDocs(q);
    const foods = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    // Sort in memory to show newest first
    const sortedFoods = foods.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return limitCount ? sortedFoods.slice(0, limitCount) : sortedFoods;
  } catch (error) {
    console.error("Error fetching foods:", error);
    return [];
  }
};

export const toggleFavorite = async (userId, foodId) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const data = userSnap.data();
      const favorites = data.favorites || [];
      let newFavorites = [];
      
      if (favorites.includes(foodId)) {
        newFavorites = favorites.filter(id => id !== foodId);
      } else {
        newFavorites = [...favorites, foodId];
      }
      
      await updateDoc(userRef, { favorites: newFavorites });
      return { success: true, isFavorite: !favorites.includes(foodId) };
    }
    return { success: false };
  } catch (error) {
    console.error("Error toggling favorite:", error);
    throw error;
  }
};

export const toggleRestaurantFavorite = async (userId, restaurantId) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      const data = userSnap.data();
      const favRestaurants = data.favRestaurants || [];
      let newFavs = [];
      
      if (favRestaurants.includes(restaurantId)) {
        newFavs = favRestaurants.filter(id => id !== restaurantId);
      } else {
        newFavs = [...favRestaurants, restaurantId];
      }
      
      await updateDoc(userRef, { favRestaurants: newFavs });
      return { success: true, isFavorite: !favRestaurants.includes(restaurantId) };
    }
    return { success: false };
  } catch (error) {
    console.error("Error toggling restaurant favorite:", error);
    throw error;
  }
};

export const getFoodsByIds = async (ids) => {
  try {
    if (!ids || ids.length === 0) return [];
    // Firestore 'in' query is limited to 10 items. For simplicity in this demo, we fetch all and filter.
    // In a real app, you'd chunk this or use a different strategy.
    const snapshot = await getDocs(foodsRef);
    return snapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(food => ids.includes(food.id));
  } catch (error) {
    console.error("Error fetching foods by IDs:", error);
    return [];
  }
};

export const getFoodById = async (id) => {
  try {
    const docRef = doc(db, 'foods', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error("Error fetching food:", error);
    return null;
  }
};

export const getFoodsByCategory = async (category) => {
  try {
    const q = query(foodsRef, where("category", "==", category));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching foods by category:", error);
    return [];
  }
};

export const searchFoods = async (searchQuery) => {
  try {
    // Basic search (Firestore doesn't support native full-text search easily)
    // We fetch all and filter in memory for simplicity in this demo
    const allFoods = await getFoods();
    return allFoods.filter(food => 
      food.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      food.restaurant.toLowerCase().includes(searchQuery.toLowerCase())
    );
  } catch (error) {
    console.error("Error searching foods:", error);
    return [];
  }
};

// Restaurants
export const getRestaurants = async () => {
  try {
    const q = query(restaurantsRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching restaurants:", error);
    // Fallback if index isn't ready
    const snapshot = await getDocs(restaurantsRef);
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
};

export const addRestaurant = async (data) => {
  try {
    const docRef = await addDoc(restaurantsRef, {
      ...data,
      createdAt: new Date().toISOString()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding restaurant:", error);
    throw error;
  }
};

export const updateRestaurant = async (id, data) => {
  try {
    const docRef = doc(db, 'restaurants', id);
    await setDoc(docRef, data, { merge: true });
    return true;
  } catch (error) {
    console.error("Error updating restaurant:", error);
    throw error;
  }
};

export const deleteRestaurant = async (id) => {
  try {
    const docRef = doc(db, 'restaurants', id);
    await deleteDoc(docRef);
    return true;
  } catch (error) {
    console.error("Error deleting restaurant:", error);
    throw error;
  }
};

export const getRestaurantById = async (id) => {
  try {
    const docRef = doc(db, 'restaurants', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error("Error fetching restaurant:", error);
    return null;
  }
};

export const getRestaurantMenu = async (restaurantName) => {
  try {
    const q = query(foodsRef, where("restaurant", "==", restaurantName));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching menu:", error);
    return [];
  }
};

// Orders
export const createOrder = async (orderData) => {
  try {
    const docRef = await addDoc(ordersRef, {
      ...orderData,
      createdAt: new Date().toISOString()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};

export const getUserOrders = async (userId) => {
  try {
    const q = query(ordersRef, where("userId", "==", userId));
    const snapshot = await getDocs(q);
    const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    // Sort in memory to avoid index requirement for now
    return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch (error) {
    console.error("Error fetching user orders:", error);
    return [];
  }
};

export const getOrderById = async (id) => {
  try {
    const docRef = doc(db, 'orders', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error("Error fetching order:", error);
    return null;
  }
};

// Admin Functions
export const getAllOrders = async () => {
  try {
    const q = query(ordersRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching all orders:", error);
    return [];
  }
};

export const updateOrderStatus = async (orderId, status) => {
  try {
    const docRef = doc(db, 'orders', orderId);
    await updateDoc(docRef, { status });
    return true;
  } catch (error) {
    console.error("Error updating order status:", error);
    throw error;
  }
};

export const getAllUsers = async () => {
  try {
    const q = query(usersRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
};

export const getUserData = async (userId) => {
  try {
    const docRef = doc(db, 'users', userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error("Error fetching user data:", error);
    return null;
  }
};

export const getGlobalSettings = async () => {
  try {
    const docRef = doc(db, 'settings', 'global');
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data();
    }
    return {
      restaurantName: 'Quickbite Nigeria',
      deliveryFee: 500,
      taxRate: 7.5,
      estimatedTime: '30-45 mins',
      isOpen: true
    };
  } catch (error) {
    console.error("Error fetching global settings:", error);
    return null;
  }
};
