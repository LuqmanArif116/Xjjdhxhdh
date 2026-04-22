import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { db } from './database';
import { generateId } from './helpers';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => { success: boolean; error?: string };
  signup: (email: string, password: string, displayName: string) => { success: boolean; error?: string };
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUserId = localStorage.getItem('ds_current_user');
    if (savedUserId) {
      const foundUser = db.getUserById(savedUserId);
      if (foundUser) setUser(foundUser);
    }
  }, []);

  const login = (email: string, password: string) => {
    const foundUser = db.getUserByEmail(email);
    if (!foundUser) return { success: false, error: 'User not found' };
    if (foundUser.password !== password) return { success: false, error: 'Invalid password' };
    
    setUser(foundUser);
    localStorage.setItem('ds_current_user', foundUser.id);
    return { success: true };
  };

  const signup = (email: string, password: string, displayName: string) => {
    if (db.getUserByEmail(email)) {
      return { success: false, error: 'Email already exists' };
    }

    const newUser: User = {
      id: generateId(),
      email,
      password,
      displayName,
      balance: 0,
      createdAt: new Date()
    };

    db.createUser(newUser);
    setUser(newUser);
    localStorage.setItem('ds_current_user', newUser.id);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ds_current_user');
  };

  const updateProfile = (updates: Partial<User>) => {
    if (!user) return;
    const updated = db.updateUser(user.id, updates);
    if (updated) setUser(updated);
  };

  const refreshUser = () => {
    if (!user) return;
    const fresh = db.getUserById(user.id);
    if (fresh) setUser(fresh);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}