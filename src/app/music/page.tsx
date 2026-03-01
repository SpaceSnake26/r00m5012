"use client";

import { useEffect, useRef } from "react";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Piano } from "@/components/music/piano";
import { Tuner } from "@/components/music/tuner";
import { Play, Square, Activity } from "lucide-react";

export default function MusicToolsPage() {
    const { isMetronomeActive, toggleMetronome, bpm, setBpm } = useAppStore();

    // Metronome audio context ref
    const audioCtxRef = useRef<AudioContext | null>(null);
    const nextNoteTimeRef = useRef(0);
    const timerIDRef = useRef<number | null>(null);

    // Core metronome loop implementation
    useEffect(() => {
        if (!isMetronomeActive) {
            if (timerIDRef.current) clearTimeout(timerIDRef.current);
            if (audioCtxRef.current) {
                audioCtxRef.current.close().catch(() => { });
                audioCtxRef.current = null;
            }
            return;
        }

        if (!audioCtxRef.current) {
            const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
            audioCtxRef.current = new AudioContext();
            nextNoteTimeRef.current = audioCtxRef.current.currentTime + 0.05;
        }

        const scheduleNote = (time: number) => {
            if (!audioCtxRef.current) return;

            const osc = audioCtxRef.current.createOscillator();
            const gain = audioCtxRef.current.createGain();

            osc.connect(gain);
            gain.connect(audioCtxRef.current.destination);

            // Simple click sound
            osc.frequency.value = 800;

            gain.gain.setValueAtTime(1, time);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);

            osc.start(time);
            osc.stop(time + 0.05);
        };

        const scheduler = () => {
            if (!audioCtxRef.current || !isMetronomeActive) return;

            // Schedule overlapping notes a bit into the future
            while (nextNoteTimeRef.current < audioCtxRef.current.currentTime + 0.1) {
                scheduleNote(nextNoteTimeRef.current);
                // Advance time by beat duration (seconds)
                const secondsPerBeat = 60.0 / bpm;
                nextNoteTimeRef.current += secondsPerBeat;
            }
            timerIDRef.current = window.setTimeout(scheduler, 25);
        };

        scheduler();

        return () => {
            if (timerIDRef.current) clearTimeout(timerIDRef.current);
        };
    }, [isMetronomeActive, bpm]);

    return (
        <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Music Tools</h1>
                <p className="text-muted-foreground">Quick access to essential practice utilities.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Metronome */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Activity className="w-5 h-5 text-primary" />
                            Metronome
                        </CardTitle>
                        <CardDescription>Keep steady time</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8 flex flex-col items-center">

                        <div className="text-6xl font-black font-mono tracking-tighter tabular-nums">
                            {bpm} <span className="text-xl text-muted-foreground font-normal tracking-normal">BPM</span>
                        </div>

                        <Slider
                            value={[bpm]}
                            min={40}
                            max={220}
                            step={1}
                            onValueChange={([val]) => setBpm(val)}
                            className="w-full max-w-sm"
                        />

                        <Button
                            size="lg"
                            variant={isMetronomeActive ? "destructive" : "default"}
                            onClick={toggleMetronome}
                            className="w-32 h-16 rounded-full"
                        >
                            {isMetronomeActive ? (
                                <>
                                    <Square className="mr-2 h-6 w-6" fill="currentColor" /> Stop
                                </>
                            ) : (
                                <>
                                    <Play className="mr-2 h-6 w-6" fill="currentColor" /> Start
                                </>
                            )}
                        </Button>
                        <p className="text-xs text-muted-foreground">Shortcut: Use "m" to toggle globally.</p>
                    </CardContent>
                </Card>

                {/* Free Piano */}
                <Card className="flex flex-col md:col-span-2 lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Reference Piano</CardTitle>
                        <CardDescription>Click to play a note</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex items-center justify-center p-6">
                        <Piano octaves={2} playAudio />
                    </CardContent>
                </Card>

                {/* Tuner */}
                <div className="md:col-span-2 lg:col-span-1">
                    <Tuner />
                </div>
            </div>
        </div>
    );
}
