import { create } from 'zustand';

interface CameraState {
  activeCameraId: string | null;
  isConnected: boolean;
  setActiveCamera: (id: string | null) => void;
  setConnected: (status: boolean) => void;
}

export const useCameraStore = create<CameraState>((set) => ({
  activeCameraId: null,
  isConnected: false,
  setActiveCamera: (id) => set({ activeCameraId: id }),
  setConnected: (status) => set({ isConnected: status }),
}));
