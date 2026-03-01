export type NoteName =
  | 'C' | 'C#' | 'Db' | 'D' | 'D#' | 'Eb' | 'E' | 'F' | 'F#' | 'Gb' | 'G' | 'G#' | 'Ab' | 'A' | 'A#' | 'Bb' | 'B' | 'H';

export type NamingSystem = 'international' | 'german';
export type RangeMode = 'one-octave' | 'two-octaves';

export interface TrainerSettings {
  namingSystem: NamingSystem;
  range: RangeMode;
  stage: number; // 1: naturals, 2: sharps, 3: flats, 4: mixed
}

export interface TrainerStats {
  attempts: number;
  correctAnswers: number;
  currentStreak: number;
  bestStreak: number;
}

export interface JournalNote {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}

export interface PracticeSession {
  id: string;
  date: string; // ISO format or YYYY-MM-DD
  time?: string;
  durationMinutes: number;
  focus: string;
  checklist?: { id: string; text: string; completed: boolean }[];
}

export interface AppState {
  // App
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  // Metronome
  isMetronomeActive: boolean;
  toggleMetronome: () => void;
  bpm: number;
  setBpm: (bpm: number) => void;
  // Trainer
  trainerSettings: TrainerSettings;
  updateTrainerSettings: (settings: Partial<TrainerSettings>) => void;
  trainerStats: TrainerStats;
  updateTrainerStats: (correct: boolean) => void;
  resetTrainerStats: () => void;
  // Journal
  journalNotes: JournalNote[];
  addJournalNote: (note: JournalNote) => void;
  updateJournalNote: (id: string, updates: Partial<JournalNote>) => void;
  deleteJournalNote: (id: string) => void;
  // Calendar
  practiceSessions: PracticeSession[];
  addPracticeSession: (session: PracticeSession) => void;
  deletePracticeSession: (id: string) => void;
}
