import type { FilterType } from '@/navigation/types';

/** Home-screen quick chips: label shown, query fired into search. */
export const QUICK_CHIPS: { label: string; query: string }[] = [
  { label: 'Exam', query: 'exam' },
  { label: 'Health', query: 'health' },
  { label: 'Travel', query: 'travel' },
  { label: 'Money', query: 'money' },
  { label: 'Peace', query: 'peace' },
  { label: 'Protection', query: 'protection' },
  { label: 'Sleep', query: 'sleep' },
  { label: 'Morning', query: 'morning' },
  { label: 'Business', query: 'business' },
  { label: 'Fear', query: 'fear' },
];

export const CATEGORIES = [
  'Health', 'Career', 'Education', 'Relationships', 'Wealth', 'Protection',
  'Peace', 'Festivals', 'Daily Life', 'Travel', 'Meditation', 'Children',
  'Pregnancy', 'Death & Mourning', 'Success', 'Confidence', 'Anxiety',
];

export const DEITIES = [
  'Ganesha', 'Shiva', 'Vishnu', 'Lakshmi', 'Durga', 'Hanuman',
  'Saraswati', 'Krishna', 'Rama', 'Universal',
];

export const LANGUAGES = [
  'Sanskrit', 'Hindi', 'Awadhi Hindi', 'Tamil', 'Telugu', 'Kannada',
  'Malayalam', 'Gujarati', 'Marathi', 'English',
];

export const DIFFICULTIES = ['short', 'medium', 'long'];

export const BROWSE_SECTIONS: {
  title: string;
  type: FilterType;
  values: string[];
}[] = [
  { title: 'By Situation', type: 'category', values: CATEGORIES },
  { title: 'By Deity', type: 'deity', values: DEITIES },
  { title: 'By Language', type: 'language', values: LANGUAGES },
  { title: 'By Length', type: 'difficulty', values: DIFFICULTIES },
];
