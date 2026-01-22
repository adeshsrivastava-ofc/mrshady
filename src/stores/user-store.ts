import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/types";

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      setUser: (user) => {
        set({ user, isAuthenticated: !!user });
      },

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      login: async (email, _password) => {
        set({ isLoading: true });
        
        // Mock API call - replace with real API
        await new Promise((resolve) => setTimeout(resolve, 1000));
        
        // Mock user data
        const mockUser: User = {
          id: "1",
          email,
          name: "John Doe",
          avatar: `https://ui-avatars.com/api/?name=John+Doe&background=8b5cf6&color=fff`,
          role: "student",
          createdAt: new Date().toISOString(),
        };
        
        set({ user: mockUser, isAuthenticated: true, isLoading: false });
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      register: async (name, email, _password) => {
        set({ isLoading: true });
        
        // Mock API call - replace with real API
        await new Promise((resolve) => setTimeout(resolve, 1000));
        
        const mockUser: User = {
          id: "1",
          email,
          name,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=8b5cf6&color=fff`,
          role: "student",
          createdAt: new Date().toISOString(),
        };
        
        set({ user: mockUser, isAuthenticated: true, isLoading: false });
      },

      updateProfile: async (data) => {
        set({ isLoading: true });
        
        // Mock API call - replace with real API
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null,
          isLoading: false,
        }));
      },
    }),
    {
      name: "mrshady-user-storage",
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
