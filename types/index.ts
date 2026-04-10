export interface BoundingBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface DetectedObject {
  label: string;
  confidence: number;
  bounds: BoundingBox;
}

export type Topic = 'química' | 'história' | 'origem' | 'economia';

export const TOPICS: Topic[] = ['química', 'história', 'origem', 'economia'];

export const TOPIC_COLORS: Record<Topic, string> = {
  química: '#8B5CF6',
  história: '#F59E0B',
  origem: '#10B981',
  economia: '#3B82F6',
};

export interface LearnedObject {
  id: string;
  label: string;
  color: string;
  topics: Topic[];
  learnedAt: string;
}

export interface StreakData {
  current: number;
  lastLearnedDate: string;
}
