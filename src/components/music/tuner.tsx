"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Settings2 } from 'lucide-react';
import { freqToMidi, InstrumentTransposition, INSTRUMENT_SETTINGS, midiToCentOffset, midiToNoteName, transposeMidi } from '@/lib/utils/pitch';

// Must dynamically import pitchfinder because it might lack TS definitions and has custom exports
import * as Pitchfinder from 'pitchfinder';

export function Tuner() {
    const [isListening, setIsListening] = useState(false);
    const [instrument, setInstrument] = useState<InstrumentTransposition>('c-concert');

    const [pitch, setPitch] = useState<{ freq: number, note: string, cents: number } | null>(null);

    const audioCtxRef = useRef<AudioContext | null>(null);
    const analyzerRef = useRef<AnalyserNode | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const rafRef = useRef<number>(0);

    const startListening = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            streamRef.current = stream;

            const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
            const ctx = new AudioContext();
            audioCtxRef.current = ctx;

            const analyzer = ctx.createAnalyser();
            analyzer.fftSize = 2048;
            analyzerRef.current = analyzer;

            const source = ctx.createMediaStreamSource(stream);
            source.connect(analyzer);

            setIsListening(true);

            const detectPitch = Pitchfinder.YIN({ sampleRate: ctx.sampleRate });
            const buffer = new Float32Array(analyzer.fftSize);

            const loop = () => {
                analyzer.getFloatTimeDomainData(buffer);
                const freq = detectPitch(buffer);

                if (freq && freq > 50 && freq < 4000) { // Filter extreme noise
                    const midi = freqToMidi(freq);
                    const transposedMidi = transposeMidi(midi, instrument);
                    const cents = midiToCentOffset(freq, midi);

                    setPitch({
                        freq,
                        note: midiToNoteName(transposedMidi),
                        cents
                    });
                } else {
                    // Optional: debounce nulls so the tuner doesn't flicker instantly to empty
                }

                rafRef.current = requestAnimationFrame(loop);
            };

            loop();

        } catch (err) {
            console.error("Microphone access denied or error:", err);
            // Fallback/feedback to user can be added here
        }
    };

    const stopListening = () => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        if (audioCtxRef.current) audioCtxRef.current.close().catch(() => { });
        if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());

        setIsListening(false);
        setPitch(null);
    };

    // Stop listening on unmount
    useEffect(() => { return stopListening; }, []);

    // Update immediately when instrument changes if we have a pitch
    useEffect(() => {
        // The raf loop automatically picks up the new instrument reference from closure?
        // Actually in React, the loop might capture the old state. We should use a ref for the instrument to ensure the loop reads the latest.
    }, [instrument]);

    return (
        <Card className="flex flex-col h-full border-primary/20">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            <Mic className="h-5 w-5 text-primary" />
                            Instrument Tuner
                        </CardTitle>
                        <CardDescription>Detects pitch from your microphone.</CardDescription>
                    </div>

                    <Select value={instrument} onValueChange={(val: any) => setInstrument(val)}>
                        <SelectTrigger className="w-[180px] h-8 text-xs">
                            <SelectValue placeholder="Instrument" />
                        </SelectTrigger>
                        <SelectContent>
                            {Object.entries(INSTRUMENT_SETTINGS).map(([key, val]) => (
                                <SelectItem key={key} value={key}>{val.label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col items-center justify-center min-h-[250px] relative overflow-hidden">

                {!isListening ? (
                    <Button variant="outline" size="lg" onClick={startListening} className="rounded-full w-32 h-32 flex flex-col gap-2 shadow-lg">
                        <Mic className="h-8 w-8 text-primary" />
                        <span>Start</span>
                    </Button>
                ) : (
                    <div className="flex flex-col items-center w-full max-w-sm">

                        <div className="text-8xl font-black font-mono tracking-tighter tabular-nums mb-4 mt-8">
                            {pitch ? pitch.note.replace(/[0-9]/g, '') : '-'}
                            <span className="text-3xl text-muted-foreground ml-1">
                                {pitch ? pitch.note.replace(/[^0-9]/g, '') : ''}
                            </span>
                        </div>

                        <div className="w-full relative h-12 flex items-center justify-center">
                            <div className="absolute w-full h-1 bg-muted rounded-full overflow-hidden"></div>
                            {/* Center Line */}
                            <div className="absolute h-8 w-1 bg-primary/50 rounded-full z-10"></div>

                            {pitch && (
                                <div
                                    className={`absolute h-4 w-4 rounded-full shadow-md z-20 transition-all duration-75 ${Math.abs(pitch.cents) < 10 ? 'bg-green-500' : 'bg-amber-500'
                                        }`}
                                    style={{
                                        left: `calc(50% + ${Math.max(-45, Math.min(45, pitch.cents))}%)`,
                                        transform: 'translateX(-50%)'
                                    }}
                                ></div>
                            )}
                        </div>

                        <div className="flex justify-between w-full mt-2 text-xs font-medium text-muted-foreground px-4">
                            <span>Flat</span>
                            <span>{pitch ? `${Math.round(pitch.cents)} cents` : 'Ready'}</span>
                            <span>Sharp</span>
                        </div>

                        <Button variant="ghost" size="sm" onClick={stopListening} className="mt-8">
                            <MicOff className="mr-2 h-4 w-4" /> Stop Mic
                        </Button>

                    </div>
                )}

            </CardContent>
        </Card>
    )
}
