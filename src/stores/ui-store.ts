import { create } from "zustand";

interface UIState {
  // Sidebar
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  
  // Modals
  activeModal: string | null;
  modalData: Record<string, unknown> | null;
  
  // Search
  searchOpen: boolean;
  searchQuery: string;
  
  // Video player
  isVideoPlaying: boolean;
  videoProgress: number;
  
  // Actions
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  
  openModal: (modalId: string, data?: Record<string, unknown>) => void;
  closeModal: () => void;
  
  toggleSearch: () => void;
  setSearchQuery: (query: string) => void;
  
  setVideoPlaying: (playing: boolean) => void;
  setVideoProgress: (progress: number) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  // Initial state
  sidebarOpen: false,
  sidebarCollapsed: false,
  activeModal: null,
  modalData: null,
  searchOpen: false,
  searchQuery: "",
  isVideoPlaying: false,
  videoProgress: 0,

  // Sidebar actions
  toggleSidebar: () => {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }));
  },
  
  setSidebarOpen: (open) => {
    set({ sidebarOpen: open });
  },
  
  setSidebarCollapsed: (collapsed) => {
    set({ sidebarCollapsed: collapsed });
  },

  // Modal actions
  openModal: (modalId, data) => {
    set({ activeModal: modalId, modalData: data ?? null });
  },
  
  closeModal: () => {
    set({ activeModal: null, modalData: null });
  },

  // Search actions
  toggleSearch: () => {
    set((state) => ({ searchOpen: !state.searchOpen }));
  },
  
  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  // Video player actions
  setVideoPlaying: (playing) => {
    set({ isVideoPlaying: playing });
  },
  
  setVideoProgress: (progress) => {
    set({ videoProgress: progress });
  },
}));
