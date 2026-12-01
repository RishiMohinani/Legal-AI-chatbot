import { create } from "zustand";
import axiosInstance from "../api/axiosInstance";

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/me");
      set({ user: res.data, isAuthenticated: true, isLoading: false });
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  login: async (email, password) => {
    const res = await axiosInstance.post("/auth/login", { email, password });
    set({ user: res.data, isAuthenticated: true });
    return res.data;
  },

  register: async (name, email, password) => {
    const res = await axiosInstance.post("/auth/register", { name, email, password });
    set({ user: res.data, isAuthenticated: true });
    return res.data;
  },

  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
    } finally {
      set({ user: null, isAuthenticated: false });
    }
  },

  forgotPassword: async (email) => {
    const res = await axiosInstance.post("/auth/forgot-password", { email });
    return res.data;
  },

  resetPassword: async (token, password) => {
    const res = await axiosInstance.post("/auth/reset-password", { token, password });
    return res.data;
  },
}));