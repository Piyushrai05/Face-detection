import { create } from 'zustand';

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
  confidence: number;
}

interface VisionState {
  detections: BoundingBox[];
  setDetections: (detections: BoundingBox[]) => void;
  clearDetections: () => void;
}

export const useVisionStore = create<VisionState>((set) => ({
  detections: [],
  setDetections: (detections) => set({ detections }),
  clearDetections: () => set({ detections: [] }),
}));
