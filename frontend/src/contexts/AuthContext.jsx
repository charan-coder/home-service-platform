import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { auth } from '../utils/firebase';
import { apiRequest } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const me = await apiRequest('/users/me');
          setProfile(me);
        } catch {
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const signup = async ({ email, password, name, role }) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await apiRequest('/auth/register-profile', {
      method: 'POST',
      body: JSON.stringify({
        uid: result.user.uid,
        name,
        role
      })
    });
  };

  const login = ({ email, password }) => signInWithEmailAndPassword(auth, email, password);
  const logout = () => signOut(auth);

  const value = useMemo(
    () => ({
      user,
      profile,
      loading,
      signup,
      login,
      logout,
      refreshProfile: async () => {
        if (!auth.currentUser) return;
        const me = await apiRequest('/users/me');
        setProfile(me);
      }
    }),
    [user, profile, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
