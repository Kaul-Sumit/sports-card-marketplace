import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
}

interface AuthActions {
  login: (user: AuthUser) => void;
  logout: () => void;
  setUser: (user: AuthUser) => void;
  demoLogin: () => void;
}

export type AuthStore = AuthState & AuthActions;

// ---------------------------------------------------------------------------
// Demo user for quick testing
// ---------------------------------------------------------------------------

const DEMO_USER: AuthUser = {
  id: "demo-user-001",
  name: "Alex Johnson",
  email: "alex@example.com",
  avatarUrl: "https://api.dicebear.com/9.x/initials/svg?seed=AJ",
};

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------

const noopStorage: Parameters<typeof createJSONStorage>[0] = () => ({
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
});

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      // ----- State ----------------------------------------------------------
      user: null,
      isAuthenticated: false,

      // ----- Actions --------------------------------------------------------

      login: (user) => {
        set({ user, isAuthenticated: true });
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      setUser: (user) => {
        set({ user, isAuthenticated: true });
      },

      demoLogin: () => {
        set({ user: DEMO_USER, isAuthenticated: true });
      },
    }),
    {
      name: "sports-card-marketplace-auth",
      storage: createJSONStorage(
        () =>
          typeof window !== "undefined" ? localStorage : noopStorage(),
      ),
    },
  ),
);
