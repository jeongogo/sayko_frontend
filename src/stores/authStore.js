import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,

      // Actions
      setUser: (user) => set({ 
        user, 
        isAuthenticated: !!user,
        error: null 
      }),
      
      setLoading: (loading) => set({ loading }),
      
      setError: (error) => set({ error }),

      // Sign in
      signIn: async (email, password) => {
        set({ loading: true, error: null });
        try {
          // Mock authentication - replace with real API call
          if (email && password) {
            const mockUser = {
              id: '1',
              email,
              name: email.split('@')[0],
              createdAt: new Date().toISOString()
            };
            
            set({ 
              user: mockUser, 
              isAuthenticated: true,
              loading: false,
              error: null 
            });
            
            return { success: true, user: mockUser };
          } else {
            throw new Error('Invalid credentials');
          }
        } catch (error) {
          set({ 
            loading: false, 
            error: error.message || 'Sign in failed',
            user: null,
            isAuthenticated: false
          });
          return { success: false, error: error.message };
        }
      },

      // Sign up
      signUp: async (email, password, confirmPassword) => {
        set({ loading: true, error: null });
        try {
          if (password !== confirmPassword) {
            throw new Error('Passwords do not match');
          }
          
          if (email && password && password.length >= 6) {
            const mockUser = {
              id: Date.now().toString(),
              email,
              name: email.split('@')[0],
              createdAt: new Date().toISOString()
            };
            
            set({ 
              user: mockUser, 
              isAuthenticated: true,
              loading: false,
              error: null 
            });
            
            return { success: true, user: mockUser };
          } else {
            throw new Error('Invalid registration data');
          }
        } catch (error) {
          set({ 
            loading: false, 
            error: error.message || 'Sign up failed',
            user: null,
            isAuthenticated: false
          });
          return { success: false, error: error.message };
        }
      },

      // Sign out
      signOut: async () => {
        set({ loading: true });
        try {
          // Add any sign out API calls here
          await new Promise(resolve => setTimeout(resolve, 500)); // Mock delay
          
          set({ 
            user: null, 
            isAuthenticated: false,
            loading: false,
            error: null 
          });
          
          return { success: true };
        } catch (error) {
          set({ 
            loading: false, 
            error: error.message || 'Sign out failed'
          });
          return { success: false, error: error.message };
        }
      },

      // Check authentication requirement
      requireAuth: (onUnauthenticated) => {
        const { isAuthenticated } = get();
        if (!isAuthenticated) {
          if (onUnauthenticated) {
            onUnauthenticated();
          }
          return false;
        }
        return true;
      },

      // Clear error
      clearError: () => set({ error: null }),

      // Reset store
      reset: () => set({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null
      })
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // Only persist user and isAuthenticated, not loading/error states
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);

export default useAuthStore;