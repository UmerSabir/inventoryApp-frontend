import { create } from "zustand";
import { jwtDecode } from "jwt-decode";

const useAuthStore = create((set) => ({
  isAuthenticated: false,
  user: null,
  token: null,
  isHydrating: true,

  login: ({ token }) => {
    const decoded = jwtDecode(token);

    localStorage.setItem("auth_token", token);

    set({
      isAuthenticated: true,
      token,
      user: {
        userId: decoded.userId,
        role: decoded.role
      }
    });
  },

  logout: () => {
    localStorage.removeItem("auth_token");
    set({
      isAuthenticated: false,
      user: null,
      token: null
    });
  },

  hydrate: () => {
    const token = localStorage.getItem("auth_token");

    if (token) {
      const decoded = jwtDecode(token);
      set({
        isAuthenticated: true,
        token,
        user: {
          userId: decoded.userId,
          role: decoded.role
        }
      });
    }

    set({ isHydrating: false });
  }
}));

export default useAuthStore;
