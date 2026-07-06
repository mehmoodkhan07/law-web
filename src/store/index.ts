"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { IUser, ChatMessage } from "@/types";

// ─────────────────────────────────────────────
// UI STORE — global UI state (theme, modals, sidebar)
// ─────────────────────────────────────────────
interface UIState {
  isMobileMenuOpen: boolean;
  isChatOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  setChatOpen: (open: boolean) => void;
  toggleChat: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  isChatOpen: false,
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  setChatOpen: (open) => set({ isChatOpen: open }),
  toggleChat: () => set((state) => ({ isChatOpen: !state.isChatOpen })),
}));

// ─────────────────────────────────────────────
// AUTH STORE — authenticated user session
// ─────────────────────────────────────────────
interface AuthState {
  user: IUser | null;
  isAuthenticated: boolean;
  setUser: (user: IUser | null) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      clearUser: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: "vanguard-auth" }
  )
);

// ─────────────────────────────────────────────
// CHAT STORE — chatbot message memory & lead state
// ─────────────────────────────────────────────
interface ChatState {
  messages: ChatMessage[];
  isLeadCapturing: boolean;
  addMessage: (msg: ChatMessage) => void;
  clearMessages: () => void;
  setLeadCapturing: (state: boolean) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  isLeadCapturing: false,
  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),
  clearMessages: () => set({ messages: [] }),
  setLeadCapturing: (isLeadCapturing) => set({ isLeadCapturing }),
}));
