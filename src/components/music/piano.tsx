"use client";

import { NoteName } from "@/lib/types";
import { formatNoteName } from "@/lib/utils/notes";
import { useAppStore } from "@/lib/store";

interface PianoProps {
    octaves?: number;
    highlightedNote?: NoteName;
    onKeyClick?: (note: NoteName) => void;
    playAudio?: boolean;
}

const OCTAVE_NOTES: NoteName[] = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const NATURAL_NOTES: NoteName[] = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

export function Piano({ octaves = 1, highlightedNote, onKeyClick, playAudio = false }: PianoProps) {
    const { trainerSettings } = useAppStore();

    const handleNoteClick = (note: NoteName) => {
        if (playAudio) {
            playTone(note);
        }
        if (onKeyClick) {
            onKeyClick(note);
        }
    };

    // Simple WebAudio synthesizer
    const playTone = (note: NoteName) => {
        try {
            const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
            if (!AudioContext) return;

            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            // Basic frequency calculation (A4 = 440Hz)
            const a4 = 440;
            // map note to distance from A4. This is a very rough mapping for MVP
            const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
            const oct = 4;
            const noteIndex = notes.indexOf(note.replace('b', '#')); // simplify
            // Just a stub frequency logic
            const a4Index = notes.indexOf('A');
            const diff = noteIndex - a4Index;
            const freq = a4 * Math.pow(2, diff / 12);

            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, ctx.currentTime);

            gain.gain.setValueAtTime(0.3, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + 1);
        } catch (e) { /* ignore web audio errors */ }
    };

    return (
        <div className="flex relative justify-center overflow-x-auto p-4 bg-zinc-900 rounded-lg shadow-xl shrink-0">
            {Array.from({ length: octaves }).map((_, octaveIndex) => (
                <div key={octaveIndex} className="flex relative">
                    {NATURAL_NOTES.map((note) => {
                        const isHighlighted = highlightedNote === note;
                        return (
                            <div
                                key={`nat-${note}-${octaveIndex}`}
                                className={`w-12 h-40 border-r border-zinc-300 rounded-b-md cursor-pointer active:bg-zinc-200 transition-colors flex items-end justify-center pb-2 select-none
                  ${isHighlighted ? 'bg-indigo-300' : 'bg-white'}`}
                                onClick={() => handleNoteClick(note)}
                            >
                                <span className="text-zinc-500 text-xs font-semibold pointer-events-none">
                                    {formatNoteName(note, trainerSettings.namingSystem)}
                                </span>
                            </div>
                        );
                    })}

                    {/* Black Keys */}
                    {['C#', 'D#', 'F#', 'G#', 'A#'].map((note) => {
                        // Calculate absolute position 
                        // C=0, D=1, E=2, F=3, G=4, A=5, B=6 -> Natural indices
                        const natIdx = note.startsWith('C') ? 0 :
                            note.startsWith('D') ? 1 :
                                note.startsWith('F') ? 3 :
                                    note.startsWith('G') ? 4 : 5;

                        const position = natIdx * 48 + 34; // 48 is w-12, 34 is offset
                        const isHighlighted = highlightedNote === note || highlightedNote === note.replace('#', 'b'); // Naive enharmonic check

                        return (
                            <div
                                key={`blk-${note}-${octaveIndex}`}
                                className={`absolute w-7 h-24 rounded-b-sm cursor-pointer active:bg-zinc-700 transition-colors z-10 select-none
                  ${isHighlighted ? 'bg-indigo-500' : 'bg-zinc-800'}`}
                                style={{ left: `${position}px` }}
                                onClick={() => handleNoteClick(note as NoteName)}
                            />
                        );
                    })}
                </div>
            ))}
        </div>
    );
}
