import { create } from 'zustand';

interface EnvironmentState {
  ready: boolean;
  setReady: (ready: boolean) => void;
}

export const useEnvironmentStore = create<EnvironmentState>((set) => ({
  ready: true,
  setReady: (ready) => set({ ready }),
}));
