import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

export const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let activeListener = 0;
    const unsubscribe = onAuthStateChanged(
      auth,
      async (currentUser) => {
        const listenerId = ++activeListener;

        if (!currentUser) {
          setUser(null);
          setLoading(false);
          return;
        }

        try {
          const userDocSnap = await getDoc(doc(db, 'usuarios', currentUser.uid));
          if (listenerId !== activeListener) return;

          const rol = userDocSnap.exists() && userDocSnap.data().rol === 'admin'
            ? 'admin'
            : 'user';
          setUser({ ...currentUser, rol });
        } catch (error) {
          if (listenerId !== activeListener) return;
          console.error('Error al obtener el rol del usuario:', error);
          setUser({ ...currentUser, rol: 'user' });
        } finally {
          if (listenerId === activeListener) setLoading(false);
        }
      },
      (error) => {
        console.error('Error al observar el estado de autenticación:', error);
        setLoading(false);
      }
    );

    return () => {
      activeListener += 1;
      unsubscribe();
    };
  }, []);

  const signup = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);
  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);
  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
