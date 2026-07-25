import { create } from "zustand";

export type Screen = "loading" | "auth" | "charcreate" | "game";

export interface CharacterStats {
  guc: number;
  cevik: number;
  day: number;
  zeka: number;
}

export interface Character {
  name: string;
  classId: string;
  className: string;
  color: string;
  accent: string;
  stats: CharacterStats;
  level: number;
  createdAt: number;
}

interface AshbornState {
  screen: Screen;
  setScreen: (screen: Screen) => void;

  currentUser: string | null;
  setCurrentUser: (user: string | null) => void;

  character: Character | null;
  setCharacter: (character: Character | null) => void;

  enterCharCreate: () => void;
}

export const useAshbornStore = create<AshbornState>((set) => ({
  screen: "loading",
  setScreen: (screen) => set({ screen }),

  currentUser: null,
  setCurrentUser: (user) => set({ currentUser: user }),

  character: null,
  setCharacter: (character) => set({ character }),

  enterCharCreate: () => set({ screen: "charcreate" }),
}));
