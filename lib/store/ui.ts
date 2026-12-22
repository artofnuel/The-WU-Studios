"use client";

import { create } from "zustand";

interface CursorState {
  active: boolean;
  label: string;
}

interface UiState {
  /** Mobile menu overlay */
  menuOpen: boolean;
  /** Set once the intro loader has finished (no loader yet — defaults true) */
  loaderDone: boolean;
  /** Active card in the pinned "Selected builds" reel (0-based) */
  reelIndex: number;
  /** Custom cursor label — e.g. "View", "Drag", "Visit live site →" */
  cursor: CursorState;

  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  setLoaderDone: (done: boolean) => void;
  setReelIndex: (index: number) => void;
  setCursor: (active: boolean, label?: string) => void;
}

export const useUiStore = create<UiState>()((set) => ({
  menuOpen: false,
  loaderDone: true,
  reelIndex: 0,
  cursor: { active: false, label: "" },

  setMenuOpen: (open) => set({ menuOpen: open }),
  toggleMenu: () => set((state) => ({ menuOpen: !state.menuOpen })),
  setLoaderDone: (done) => set({ loaderDone: done }),
  setReelIndex: (index) => set({ reelIndex: index }),
  setCursor: (active, label = "") =>
    set((state) =>
      state.cursor.active === active && state.cursor.label === label
        ? state
        : { cursor: { active, label } },
    ),
}));
