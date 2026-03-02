
import { User } from '../types';

// We now use LocalStorage as our "Database" to avoid needing a separate server.js
const DB_KEY = 'unipath_students_db';

export const checkDbConnection = async (): Promise<boolean> => {
  // Always "connected" because we are using browser storage
  return true;
};

export const signupUser = async (name: string, email: string): Promise<{ success: boolean; data?: any; error?: string }> => {
  try {
    const existingData = localStorage.getItem(DB_KEY);
    const users: User[] = existingData ? JSON.parse(existingData) : [];
    
    // Check for duplicate email locally
    if (users.some(u => u.email === email)) {
      return { success: false, error: "This email is already registered." };
    }

    const newUser: User = {
      name,
      email,
      signupDate: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem(DB_KEY, JSON.stringify(users));
    
    return { success: true, data: newUser };
  } catch (err) {
    return { success: false, error: "Local storage is full or disabled." };
  }
};

export const getAllUsers = async (): Promise<User[]> => {
  const data = localStorage.getItem(DB_KEY);
  return data ? JSON.parse(data) : [];
};
