// Mock Firebase Replacement for Local-Only Operation
import { useState, useEffect } from 'react';

// Mock User Type
export interface MockUser {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  isAnonymous: boolean;
}

// Global Auth State Simulation
let authChangeListeners: ((user: MockUser | null) => void)[] = [];
let currentUser: MockUser | null = (() => {
  const saved = localStorage.getItem('dhanrakshak_user');
  return saved ? JSON.parse(saved) : null;
})();

const notifyListeners = () => {
  authChangeListeners.forEach(listener => listener(currentUser));
};

export const auth = {
  currentUser,
};

export const onAuthStateChanged = (authObj: any, callback: (user: MockUser | null) => void) => {
  authChangeListeners.push(callback);
  // Initial broadcast
  setTimeout(() => callback(currentUser), 0);
  return () => {
    authChangeListeners = authChangeListeners.filter(l => l !== callback);
  };
};

export const signInWithGoogle = async () => {
  const mockUser: MockUser = {
    uid: 'google-user-123',
    displayName: 'Aravind Sharma',
    email: 'aravind@guardian.node',
    photoURL: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Aravind',
    isAnonymous: false,
  };
  currentUser = mockUser;
  localStorage.setItem('dhanrakshak_user', JSON.stringify(mockUser));
  notifyListeners();
  return { user: mockUser };
};

export const signInGuest = async () => {
  const mockUser: MockUser = {
    uid: 'guest-' + Math.random().toString(36).substr(2, 9),
    displayName: 'Guest_Node',
    email: 'guest@dhanrakshak.local',
    photoURL: '',
    isAnonymous: true,
  };
  currentUser = mockUser;
  localStorage.setItem('dhanrakshak_user', JSON.stringify(mockUser));
  notifyListeners();
  return { user: mockUser };
};

export const logout = async () => {
  currentUser = null;
  localStorage.removeItem('dhanrakshak_user');
  notifyListeners();
};

// Mock Database (Firestore Replacement)
export const db = {}; 

export const syncUserToFirestore = async (user: MockUser) => {
  console.log('User synced to local repository:', user.displayName);
  // In a real mock, we could initialize local storage data here
};

// Mock Data Seeding Logic (Internal)
const getInitialData = () => {
  const saved = localStorage.getItem('dhanrakshak_ledger');
  if (saved) return JSON.parse(saved);

  const initialLedger = [
    { id: '1', merchant: 'Amazon', amount: 12500, category: 'Shopping', date: new Date(Date.now() - 1000*60*60*2).toISOString(), anomalyScore: 0.8 },
    { id: '2', merchant: 'Uber', amount: 850, category: 'Transport', date: new Date(Date.now() - 1000*60*60*24).toISOString(), anomalyScore: 0.1 },
    { id: '3', merchant: 'Netflix', amount: 1299, category: 'Subscription', date: new Date(Date.now() - 1000*60*60*24*5).toISOString(), anomalyScore: 0.05 },
    { id: '4', merchant: 'Starbucks', amount: 450, category: 'Dining', date: new Date(Date.now() - 1000*60*60*4).toISOString(), anomalyScore: 0.2 },
    { id: '5', merchant: 'Apple', amount: 89000, category: 'Technology', date: new Date(Date.now() - 1000*60*60*24*10).toISOString(), anomalyScore: 0.95 },
  ];
  localStorage.setItem('dhanrakshak_ledger', JSON.stringify(initialLedger));
  return initialLedger;
};

// Hook for Ledger Data
export const useLedger = () => {
  const [data, setData] = useState(getInitialData());
  
  const addTransaction = (tx: any) => {
    const newData = [{ ...tx, id: Math.random().toString(36).substr(2, 9) }, ...data];
    setData(newData);
    localStorage.setItem('dhanrakshak_ledger', JSON.stringify(newData));
  };

  return { transactions: data, addTransaction };
};
