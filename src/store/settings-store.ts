import { create } from 'zustand';

interface SettingsState {
  confidenceThreshold: number;
  setConfidenceThreshold: (threshold: number) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  confidenceThreshold: 0.5,
  setConfidenceThreshold: (threshold) => set({ confidenceThreshold: threshold }),
}));
