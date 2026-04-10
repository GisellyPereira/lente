import { create } from 'zustand';
import type { Topic } from '../types';

interface LessonState {
  currentLesson: string;
  isLoading: boolean;
  activeTopic: Topic;
  setLesson: (lesson: string) => void;
  appendToken: (token: string) => void;
  setTopic: (topic: Topic) => void;
  setIsLoading: (value: boolean) => void;
  reset: () => void;
}

export const useLessonStore = create<LessonState>((set) => ({
  currentLesson: '',
  isLoading: false,
  activeTopic: 'química',
  setLesson: (lesson) => set({ currentLesson: lesson }),
  appendToken: (token) =>
    set((state) => ({ currentLesson: state.currentLesson + token })),
  setTopic: (topic) => set({ activeTopic: topic }),
  setIsLoading: (value) => set({ isLoading: value }),
  reset: () => set({ currentLesson: '', isLoading: false, activeTopic: 'química' }),
}));
