import { create } from 'zustand';
import type { LearnedObject, StreakData, Topic } from '../types';
import * as StorageService from '../services/StorageService';

interface UserState {
  learnedObjects: LearnedObject[];
  streak: StreakData;
  loadFromStorage: () => Promise<void>;
  addObject: (label: string, topic: Topic) => void;
  updateStreak: () => void;
}

const OBJECT_COLORS = [
  '#5DCAA5', '#8B5CF6', '#F59E0B', '#3B82F6',
  '#EF4444', '#EC4899', '#14B8A6', '#F97316',
];

function pickColor(index: number): string {
  return OBJECT_COLORS[index % OBJECT_COLORS.length];
}

function todayISO(): string {
  return new Date().toISOString().split('T')[0];
}

export const useUserStore = create<UserState>((set, get) => ({
  learnedObjects: [],
  streak: { current: 0, lastLearnedDate: '' },

  loadFromStorage: async () => {
    const objects = await StorageService.getObjects();
    const streak = await StorageService.getStreak();
    set({ learnedObjects: objects, streak });
  },

  addObject: (label, topic) => {
    const { learnedObjects } = get();
    const existing = learnedObjects.find(
      (o) => o.label.toLowerCase() === label.toLowerCase(),
    );

    if (existing) {
      const updatedTopics = existing.topics.includes(topic)
        ? existing.topics
        : [...existing.topics, topic];
      const updated: LearnedObject = { ...existing, topics: updatedTopics };
      StorageService.saveObject(updated);
      set({
        learnedObjects: learnedObjects.map((o) =>
          o.id === existing.id ? updated : o,
        ),
      });
    } else {
      const newObj: LearnedObject = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        label,
        color: pickColor(learnedObjects.length),
        topics: [topic],
        learnedAt: new Date().toISOString(),
      };
      StorageService.saveObject(newObj);
      set({ learnedObjects: [...learnedObjects, newObj] });
    }
  },

  updateStreak: () => {
    const { streak } = get();
    const today = todayISO();
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .split('T')[0];

    let newStreak: StreakData;
    if (streak.lastLearnedDate === today) {
      return;
    } else if (streak.lastLearnedDate === yesterday) {
      newStreak = { current: streak.current + 1, lastLearnedDate: today };
    } else {
      newStreak = { current: 1, lastLearnedDate: today };
    }

    StorageService.saveStreak(newStreak);
    set({ streak: newStreak });
  },
}));
