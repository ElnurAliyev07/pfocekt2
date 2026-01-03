import { create } from 'zustand';
import { User } from '../types/user.type';
import {  logoutAction } from '../actions/auth.actions';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
  clearAuth: () => void;
}

const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

 

  logout: async () => {
    set({ isLoading: true });
    try {
      await logoutAction();
      get().clearAuth();
    } catch (error) {
      // Even if the server action fails, clear the auth state
      get().clearAuth();
    } finally {
      set({ isLoading: false });
    }
  },

  setUser: (user: User | null) => {
    set({ 
      user, 
      isAuthenticated: !!user,
      error: null,
    });
  },

  clearAuth: () => {
    set({
      user: null,
      isAuthenticated: false,
      error: null,
    });
  },
}));

export default useAuthStore;