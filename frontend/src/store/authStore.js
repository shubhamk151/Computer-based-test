import { create } from "zustand";
import { logoutUser } from "../features/auth/api/auth";

export const useAuthStore = create((set) => ({
  user: (() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  })(),

  setUser: (user) => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    }
    set({ user });
  },

  logout: async () => {
    try {
      // Make API call to logout
      await logoutUser();

      // Remove token cookie
      document.cookie =
        "accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

      // Remove from localStorage
      localStorage.removeItem("user");

      set({ user: null });
      return { success: true };
    } catch (error) {
      console.error("Logout failed:", error);
      return { success: false, error };
    }
  },
}));
