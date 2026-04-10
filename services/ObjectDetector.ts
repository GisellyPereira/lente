import type { DetectedObject } from '../types';

// Stub para MVP no Expo Go.
// Em produção com build nativo, integrar @infinitered/react-native-mlkit-object-detection aqui.

let frameCount = 0;
let lastResult: DetectedObject | null = null;

const THROTTLE_INTERVAL = 30;

export async function initDetector(): Promise<void> {
  // No-op no Expo Go
}

export async function detect(_imagePath: string): Promise<DetectedObject | null> {
  frameCount++;
  if (frameCount % THROTTLE_INTERVAL !== 0) {
    return lastResult;
  }
  return null;
}

export function resetDetector(): void {
  frameCount = 0;
  lastResult = null;
}
