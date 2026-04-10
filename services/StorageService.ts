import AsyncStorage from '@react-native-async-storage/async-storage';
import type { LearnedObject, StreakData } from '../types';

const KEYS = {
  OBJECTS: 'learned-objects',
  STREAK: 'streak-data',
} as const;

export async function saveObject(obj: LearnedObject): Promise<void> {
  const objects = await getObjects();
  const existing = objects.findIndex((o) => o.id === obj.id);
  if (existing >= 0) {
    objects[existing] = obj;
  } else {
    objects.push(obj);
  }
  await AsyncStorage.setItem(KEYS.OBJECTS, JSON.stringify(objects));
}

export async function getObjects(): Promise<LearnedObject[]> {
  const raw = await AsyncStorage.getItem(KEYS.OBJECTS);
  if (!raw) return [];
  return JSON.parse(raw) as LearnedObject[];
}

export async function saveStreak(streak: StreakData): Promise<void> {
  await AsyncStorage.setItem(KEYS.STREAK, JSON.stringify(streak));
}

export async function getStreak(): Promise<StreakData> {
  const raw = await AsyncStorage.getItem(KEYS.STREAK);
  if (!raw) return { current: 0, lastLearnedDate: '' };
  return JSON.parse(raw) as StreakData;
}
