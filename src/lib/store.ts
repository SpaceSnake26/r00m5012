import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, TrainerSettings, TrainerStats } from './types';

const defaultSettings: TrainerSettings = {
    namingSystem: 'international',
    range: 'one-octave',
    stage: 1,
};

const defaultStats: TrainerStats = {
    attempts: 0,
    correctAnswers: 0,
    currentStreak: 0,
    bestStreak: 0,
};

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            // Theme
            isDarkMode: false,
            toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

            // Metronome
            isMetronomeActive: false,
            toggleMetronome: () => set((state) => ({ isMetronomeActive: !state.isMetronomeActive })),
            bpm: 120,
            setBpm: (bpm) => set({ bpm }),

            // Trainer Settings
            trainerSettings: defaultSettings,
            updateTrainerSettings: (newSettings) =>
                set((state) => ({
                    trainerSettings: { ...state.trainerSettings, ...newSettings }
                })),

            // Journal Notes
            journalNotes: [
                {
                    id: '1',
                    title: 'Welcome to your Journal',
                    content: 'Here you can keep track of practice ideas, teachers notes, or song ideas.',
                    tags: ['general'],
                    createdAt: Date.now(),
                    updatedAt: Date.now()
                }
            ],
            addJournalNote: (note) => set((state) => ({ journalNotes: [note, ...state.journalNotes] })),
            updateJournalNote: (id, updates) => set((state) => ({
                journalNotes: state.journalNotes.map(n => n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n)
            })),
            deleteJournalNote: (id) => set((state) => ({
                journalNotes: state.journalNotes.filter(n => n.id !== id)
            })),

            // Calendar Sessions
            practiceSessions: [],
            addPracticeSession: (session) => set((state) => ({ practiceSessions: [...state.practiceSessions, session] })),
            deletePracticeSession: (id) => set((state) => ({
                practiceSessions: state.practiceSessions.filter(s => s.id !== id)
            })),

            // Trainer Stats
            trainerStats: defaultStats,
            updateTrainerStats: (correct) => set((state) => {
                const stats = state.trainerStats;
                const newStreak = correct ? stats.currentStreak + 1 : 0;
                return {
                    trainerStats: {
                        attempts: stats.attempts + 1,
                        correctAnswers: stats.correctAnswers + (correct ? 1 : 0),
                        currentStreak: newStreak,
                        bestStreak: Math.max(stats.bestStreak, newStreak),
                    }
                };
            }),
            resetTrainerStats: () => set({ trainerStats: defaultStats })
        }),
        {
            name: 'room-5012-storage',
        }
    )
);
