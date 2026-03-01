export type InstrumentTransposition = 'c-concert' | 'guitar' | 'alto-sax' | 'tenor-sax';

export const INSTRUMENT_SETTINGS: Record<InstrumentTransposition, { label: string, shiftSemitones: number }> = {
    'c-concert': { label: 'Concert Pitch (Piano, Voice)', shiftSemitones: 0 },
    'guitar': { label: 'Guitar / E-Guitar', shiftSemitones: 12 }, // Sounds octave lower than written
    'alto-sax': { label: 'Alto Saxophone (Eb)', shiftSemitones: 9 }, // Sounds Major 6th lower
    'tenor-sax': { label: 'Tenor Saxophone (Bb)', shiftSemitones: 14 } // Sounds Major 9th lower
};

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function freqToMidi(freq: number): number {
    return Math.round(69 + 12 * Math.log2(freq / 440));
}

export function midiToNoteName(midi: number): string {
    const octave = Math.floor(midi / 12) - 1;
    const noteIndex = midi % 12;
    return `${NOTE_NAMES[noteIndex]}${octave}`;
}

export function midiToCentOffset(freq: number, midi: number): number {
    const correctFreq = 440 * Math.pow(2, (midi - 69) / 12);
    // 1200 cents in an octave (log2(freqRatio) * 1200)
    return 1200 * Math.log2(freq / correctFreq);
}

export function transposeMidi(midi: number, instrument: InstrumentTransposition): number {
    return midi + INSTRUMENT_SETTINGS[instrument].shiftSemitones;
}
