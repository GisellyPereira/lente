import { create } from 'zustand';
import type { DetectedObject } from '../types';

interface CameraState {
  detectedObject: DetectedObject | null;
  isDetecting: boolean;
  setDetectedObject: (obj: DetectedObject | null) => void;
  clearDetectedObject: () => void;
  setIsDetecting: (value: boolean) => void;
}

export const useCameraStore = create<CameraState>((set) => ({
  detectedObject: null,
  isDetecting: false,
  setDetectedObject: (obj) => set({ detectedObject: obj }),
  clearDetectedObject: () => set({ detectedObject: null }),
  setIsDetecting: (value) => set({ isDetecting: value }),
}));
