import { NamingSystem, NoteName, RangeMode } from '../types';

// Base representation is always international sharp relative
const ALL_NOTES_SHARPS_1: NoteName[] = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function getNotesForStage(stage: number): NoteName[] {
    switch (stage) {
        case 1: // Naturals only
            return ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
        case 2: // Naturals + Sharps
            return ALL_NOTES_SHARPS_1;
        case 3: // Naturals + Flats
            return ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
        case 4: // Mixed
        default:
            return ['C', 'C#', 'Db', 'D', 'D#', 'Eb', 'E', 'F', 'F#', 'Gb', 'G', 'G#', 'Ab', 'A', 'A#', 'Bb', 'B'];
    }
}

export function formatNoteName(note: NoteName, system: NamingSystem): string {
    if (system === 'international') return note;

    // German translation
    if (note === 'B') return 'H';
    if (note === 'Bb' || note === 'A#') return 'B';
    return note;
}

export function generateRandomNote(stage: number): NoteName {
    const notes = getNotesForStage(stage);
    return notes[Math.floor(Math.random() * notes.length)];
}

export function checkAnswer(selectedNote: NoteName, correctNote: NoteName): boolean {
    // If exact match
    if (selectedNote === correctNote) return true;

    // Enharmonic equivalents
    const enharmonics: Record<string, string> = {
        'C#': 'Db', 'Db': 'C#',
        'D#': 'Eb', 'Eb': 'D#',
        'F#': 'Gb', 'Gb': 'F#',
        'G#': 'Ab', 'Ab': 'G#',
        'A#': 'Bb', 'Bb': 'A#'
    };

    return enharmonics[selectedNote] === correctNote;
}

// Convert NoteName to staff position (Y offset)
// This is a simple mock mapping for treble clef from middle C (C4)
export const staffPositions: Record<NoteName, number> = {
    'C': 0, 'C#': 0, 'Db': 0,
    'D': 1, 'D#': 1, 'Eb': 1,
    'E': 2,
    'F': 3, 'F#': 3, 'Gb': 3,
    'G': 4, 'G#': 4, 'Ab': 4,
    'A': 5, 'A#': 5, 'Bb': 5,
    'B': 6, 'H': 6,
};
