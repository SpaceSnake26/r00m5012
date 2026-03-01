"use client";

import { useState, useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { generateRandomNote, checkAnswer, formatNoteName } from "@/lib/utils/notes";
import { NoteName } from "@/lib/types";
import { SimpleStaff } from "@/components/learn/staff-mode";
import { InteractiveStaff } from "@/components/learn/interactive-staff";
import { Piano } from "@/components/music/piano";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle2, PlayCircle } from "lucide-react";

export default function NotesTrainerPage() {
    const { trainerSettings, updateTrainerSettings, trainerStats, updateTrainerStats } = useAppStore();

    const [currentNote, setCurrentNote] = useState<NoteName>('C');
    const [feedback, setFeedback] = useState<'idle' | 'correct' | 'incorrect'>('idle');
    const [mode, setMode] = useState<'flashcards' | 'staff' | 'dictation'>('flashcards');

    const [dictationPos, setDictationPos] = useState<number | null>(null);

    // Next Question logic
    const nextQuestion = () => {
        setFeedback('idle');
        const note = generateRandomNote(trainerSettings.stage);
        setCurrentNote(note);
    };

    // Initial load
    useEffect(() => {
        nextQuestion();
    }, [trainerSettings.stage]); // Re-generate if stage changes

    const handleAnswer = (answerNode: NoteName) => {
        if (feedback !== 'idle') return;

        const isCorrect = checkAnswer(answerNode, currentNote);
        setFeedback(isCorrect ? 'correct' : 'incorrect');
        updateTrainerStats(isCorrect);

        setTimeout(() => {
            nextQuestion();
        }, 1000);
    };

    const playCurrentTone = () => {
        try {
            const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
            const noteIndex = notes.indexOf(currentNote.replace('b', '#'));
            const a4Index = notes.indexOf('A');
            const diff = noteIndex - a4Index;
            const freq = 440 * Math.pow(2, diff / 12);
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            gain.gain.setValueAtTime(0.3, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.5);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 1.5);
        } catch (e) { }
    };

    const handleDictationAnswer = (pos: number) => {
        if (feedback !== 'idle') return;
        setDictationPos(pos);

        const naturals = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
        const assumedNote = naturals[(pos % 7 + 7) % 7] as NoteName;

        // Match the natural base since the app might play sharps/flats, dictation is tricky without key signatures.
        // For MVP Dictation, we evaluate only the natural base matching.
        // Wait, if it's C#, then assumedNote C matches? Let's check the base!
        const correctBase = currentNote.replace('#', '').replace('b', '');
        const isCorrect = checkAnswer(assumedNote, correctBase as NoteName);

        setFeedback(isCorrect ? 'correct' : 'incorrect');
        updateTrainerStats(isCorrect);

        setTimeout(() => {
            nextQuestion();
            setDictationPos(null);
        }, 1500);
    };

    const getNamingSystemLabel = () => trainerSettings.namingSystem === 'international' ? 'International (A-B)' : 'German (A-H)';

    return (
        <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Notes Trainer</h1>
                    <p className="text-muted-foreground">Master the fretboard, keys, and staff.</p>
                </div>
                <div className="flex bg-card border rounded-lg p-2 gap-4 text-sm font-medium">
                    <div className="flex flex-col items-center px-4">
                        <span className="text-muted-foreground text-xs">Streak</span>
                        <span className="text-2xl font-bold text-primary">{trainerStats.currentStreak}</span>
                    </div>
                    <div className="w-px bg-border" />
                    <div className="flex flex-col items-center px-4">
                        <span className="text-muted-foreground text-xs">Best</span>
                        <span className="text-2xl font-bold">{trainerStats.bestStreak}</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-6">
                {/* Main Trainer Area */}
                <Card className="flex flex-col">
                    <CardHeader>
                        <Tabs value={mode} onValueChange={(v) => setMode(v as any)}>
                            <TabsList className="grid w-full grid-cols-3">
                                <TabsTrigger value="flashcards">Flashcards</TabsTrigger>
                                <TabsTrigger value="staff">Staff Mode</TabsTrigger>
                                <TabsTrigger value="dictation">Dictation</TabsTrigger>
                            </TabsList>
                        </Tabs>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col items-center justify-center min-h-[400px]">

                        {/* Feedback overlay */}
                        <div className="h-12 mb-8 flex items-center justify-center">
                            {feedback !== 'idle' && (
                                <div className={`flex items-center gap-2 text-xl font-bold animate-in slide-in-from-bottom-4 ${feedback === 'correct' ? 'text-green-500' : 'text-red-500'}`}>
                                    {feedback === 'correct' ? <CheckCircle2 className="h-8 w-8" /> : <AlertCircle className="h-8 w-8" />}
                                    {feedback === 'correct' ? 'Correct!' : 'Try Again'}
                                </div>
                            )}
                        </div>

                        {mode === 'flashcards' && (
                            <div className="flex flex-col items-center space-y-12">
                                <div className="text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-primary to-indigo-600">
                                    {formatNoteName(currentNote, trainerSettings.namingSystem)}
                                </div>
                                <p className="text-muted-foreground">Play this note on the piano below:</p>
                                <Piano octaves={trainerSettings.range === 'two-octaves' ? 2 : 1} onKeyClick={handleAnswer} playAudio />
                            </div>
                        )}

                        {mode === 'staff' && (
                            <div className="flex flex-col items-center space-y-8 w-full">
                                <p className="text-muted-foreground mb-4">Identify the note on the staff:</p>
                                <SimpleStaff note={currentNote} />

                                {/* Note Selection Buttons */}
                                <div className="flex flex-wrap justify-center gap-2 mt-8">
                                    {['C', 'D', 'E', 'F', 'G', 'A', 'B'].map((baseName) => {
                                        const nameToDisplay = formatNoteName(baseName as NoteName, trainerSettings.namingSystem);
                                        return (
                                            <Button
                                                key={baseName}
                                                variant="outline"
                                                size="lg"
                                                className="text-lg w-16 h-16"
                                                onClick={() => handleAnswer(baseName as NoteName)}
                                            >
                                                {nameToDisplay}
                                            </Button>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {mode === 'dictation' && (
                            <div className="flex flex-col items-center space-y-8 w-full px-4">
                                <div className="text-center space-y-4">
                                    <p className="text-muted-foreground">Listen to the tone and place it on the staff.</p>
                                    <Button size="lg" onClick={playCurrentTone} variant="secondary" className="rounded-full h-16 px-8 mt-4">
                                        <PlayCircle className="mr-2 h-6 w-6" /> Play Tone
                                    </Button>
                                </div>
                                <div className="w-full">
                                    <InteractiveStaff
                                        onNotePlaced={handleDictationAnswer}
                                        placedPosition={dictationPos}
                                        showFeedback={dictationPos !== null ? feedback : 'idle'}
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground mt-4">For accidentals, place the note on the natural line/space.</p>
                            </div>
                        )}

                    </CardContent>
                </Card>

                {/* Settings Sidebar */}
                <Card>
                    <CardHeader>
                        <CardTitle>Settings</CardTitle>
                        <CardDescription>Adjust difficulty and naming rules.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">

                        <div className="space-y-2">
                            <Label>Stage</Label>
                            <ToggleGroup
                                type="single"
                                value={trainerSettings.stage.toString()}
                                onValueChange={(v) => { if (v) updateTrainerSettings({ stage: parseInt(v) }) }}
                                className="justify-start"
                            >
                                <ToggleGroupItem value="1" title="Naturals only">1</ToggleGroupItem>
                                <ToggleGroupItem value="2" title="Sharps">2</ToggleGroupItem>
                                <ToggleGroupItem value="3" title="Flats">3</ToggleGroupItem>
                                <ToggleGroupItem value="4" title="Mixed">4</ToggleGroupItem>
                            </ToggleGroup>
                            <p className="text-xs text-muted-foreground">
                                {trainerSettings.stage === 1 && "Naturals (C D E F G A B)"}
                                {trainerSettings.stage === 2 && "Added Sharps (#)"}
                                {trainerSettings.stage === 3 && "Added Flats (b)"}
                                {trainerSettings.stage === 4 && "All Notes Mixed"}
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="naming-toggle" className="flex flex-col gap-1">
                                    <span>Naming System</span>
                                    <span className="font-normal text-xs text-muted-foreground">{getNamingSystemLabel()}</span>
                                </Label>
                                <Switch
                                    id="naming-toggle"
                                    checked={trainerSettings.namingSystem === 'german'}
                                    onCheckedChange={(c) => updateTrainerSettings({ namingSystem: c ? 'german' : 'international' })}
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <Label htmlFor="range-toggle" className="flex flex-col gap-1">
                                    <span>Range</span>
                                    <span className="font-normal text-xs text-muted-foreground">
                                        {trainerSettings.range === 'two-octaves' ? '2 Octaves' : '1 Octave'}
                                    </span>
                                </Label>
                                <Switch
                                    id="range-toggle"
                                    checked={trainerSettings.range === 'two-octaves'}
                                    onCheckedChange={(c) => updateTrainerSettings({ range: c ? 'two-octaves' : 'one-octave' })}
                                />
                            </div>
                        </div>

                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
