import { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Fetch user data from Firestore
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        if (userDoc.exists()) {
          setUser({ ...currentUser, ...userDoc.data() });
        } else {
          setUser(currentUser);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
    if (userDoc.exists()) {
      setUser({ ...userCredential.user, ...userDoc.data() });
    } else {
      setUser(userCredential.user);
    }
    return userCredential;
  };

  const register = async (email, password, name, phone = '', address = '', profileImage = null) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const currentUser = userCredential.user;
    
    let photoURL = '';
    
    // Upload profile image to Cloudinary if provided
    if (profileImage) {
      // Credentials pulled from .env for security
      const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME; 
      const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

      const formData = new FormData();
      formData.append('file', profileImage);
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

      try {
        const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
          method: 'POST',
          body: formData
        });
        const data = await res.json();
        if (data.secure_url) {
          photoURL = data.secure_url;
        } else {
          console.error("Cloudinary error:", data);
        }
      } catch (err) {
        console.error("Failed to upload image to Cloudinary", err);
      }
    }
    
    // Update profile
    await updateProfile(currentUser, { 
      displayName: name,
      ...(photoURL && { photoURL })
    });
    
    // Save to Firestore
    const userData = {
      name,
      email,
      phone,
      address,
      photoURL,
      role: 'user', // Strictly set to user. Admin role must be granted manually in Firestore.
      createdAt: new Date().toISOString()
    };
    await setDoc(doc(db, 'users', currentUser.uid), userData);
    
    setUser({ ...currentUser, ...userData });
    
    return userCredential;
  };

  const updateUserProfile = async (updatedData) => {
    if (!auth.currentUser) throw new Error("No user logged in");
    
    let photoURL = user.photoURL;
    
    if (updatedData.profileImage) {
      const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME; 
      const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
      const formData = new FormData();
      formData.append('file', updatedData.profileImage);
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.secure_url) photoURL = data.secure_url;
    }

    // Update Auth Profile
    await updateProfile(auth.currentUser, {
      displayName: updatedData.name || user.name,
      photoURL: photoURL
    });

    // Update Firestore
    const userDocRef = doc(db, 'users', auth.currentUser.uid);
    const finalData = {
      ...user,
      name: updatedData.name || user.name,
      phone: updatedData.phone || user.phone || '',
      address: updatedData.address || user.address || '',
      photoURL: photoURL,
      updatedAt: new Date().toISOString()
    };
    
    // Remove complex Firebase user object before saving to Firestore
    const { auth: _, ...serializableData } = finalData;
    
    await setDoc(userDocRef, serializableData, { merge: true });
    
    setUser(finalData);
    return true;
  };

  const logout = () => {
    return signOut(auth);
  };

  const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, resetPassword, updateUserProfile }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
