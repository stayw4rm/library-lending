import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { User } from '../types/auth';
import * as authService from '../services/authService';

interface AuthState {
  token: string | null;
  user: User | null;
  expiresAt: number | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      expiresAt: null,

      login: async (username, password) => {
        const session = await authService.login(username, password);
        set({ token: session.token, user: session.user, expiresAt: session.expiresAt });
      },

      logout: () => {
        set({ token: null, user: null, expiresAt: null });
      },
    }),
    {
      name: 'library-auth',
      // sessionStorage: kept while this tab is open, wiped when the tab closes
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);