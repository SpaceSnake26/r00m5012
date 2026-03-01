"use client";

import { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isToday } from "date-fns";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { PracticeSession } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function CalendarPage() {
    const { practiceSessions, addPracticeSession } = useAppStore();

    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [isAddOpen, setIsAddOpen] = useState(false);

    // New session form
    const [duration, setDuration] = useState("30");
    const [focus, setFocus] = useState("");

    const handleAddSession = () => {
        if (!focus) return;
        const session: PracticeSession = {
            id: crypto.randomUUID(),
            date: format(selectedDate, "yyyy-MM-dd"),
            durationMinutes: parseInt(duration) || 30,
            focus,
        };
        addPracticeSession(session);
        setFocus("");
        setIsAddOpen(false);
    };

    const getDaysInMonth = () => {
        const start = startOfMonth(currentDate);
        const end = endOfMonth(currentDate);
        // Add padding days for beginning of week if needed (MVP: just the exact days)
        return eachDayOfInterval({ start, end });
    };

    const selectedDateStr = format(selectedDate, "yyyy-MM-dd");
    const sessionsForDate = practiceSessions.filter(s => s.date === selectedDateStr);

    return (
        <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Practice Calendar</h1>
                <p className="text-muted-foreground">Plan and review your training sessions.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Calendar Grid */}
                <Card className="md:col-span-2 flex flex-col">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-xl">{format(currentDate, "MMMM yyyy")}</CardTitle>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" onClick={() => setCurrentDate(subMonths(currentDate, 1))}>
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" onClick={() => setCurrentDate(new Date())}>Today</Button>
                            <Button variant="outline" size="icon" onClick={() => setCurrentDate(addMonths(currentDate, 1))}>
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <div className="grid grid-cols-7 gap-1 text-center mb-2">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                                <div key={d} className="text-xs font-semibold text-muted-foreground py-2">{d}</div>
                            ))}
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                            {/* Pad start of month */}
                            {Array.from({ length: startOfMonth(currentDate).getDay() }).map((_, i) => (
                                <div key={`empty-${i}`} className="p-4" />
                            ))}

                            {/* Actual days */}
                            {getDaysInMonth().map(day => {
                                const isSelected = isSameDay(day, selectedDate);
                                const isTdy = isToday(day);
                                const daySessions = practiceSessions.filter(s => s.date === format(day, "yyyy-MM-dd"));

                                return (
                                    <button
                                        key={day.toISOString()}
                                        onClick={() => setSelectedDate(day)}
                                        className={`
                      relative p-2 md:p-4 aspect-square rounded-md border flex flex-col items-center justify-start transition-colors
                      ${!isSameMonth(day, currentDate) ? 'opacity-30' : ''}
                      ${isSelected ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-accent hover:text-accent-foreground bg-card'}
                    `}
                                    >
                                        <span className={`text-sm font-medium ${isTdy && !isSelected ? 'text-primary' : ''}`}>
                                            {format(day, 'd')}
                                        </span>
                                        {daySessions.length > 0 && (
                                            <div className="mt-auto flex gap-1">
                                                {daySessions.map((_, i) => (
                                                    <div
                                                        key={i}
                                                        className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-primary-foreground/70' : 'bg-primary'}`}
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </button>
                                )
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Selected Date Details */}
                <Card className="flex flex-col h-[500px]">
                    <CardHeader>
                        <CardTitle>{format(selectedDate, "EEEE, MMMM do")}</CardTitle>
                        <CardDescription>{sessionsForDate.length} session{sessionsForDate.length !== 1 ? 's' : ''}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                        <ScrollArea className="flex-1 pr-4 mb-4">
                            <div className="space-y-4">
                                {sessionsForDate.length === 0 ? (
                                    <p className="text-muted-foreground text-sm">No practice scheduled.</p>
                                ) : (
                                    sessionsForDate.map(session => (
                                        <div key={session.id} className="p-3 bg-muted rounded-lg border">
                                            <div className="font-semibold">{session.focus}</div>
                                            <div className="text-sm text-muted-foreground mt-1">
                                                {session.durationMinutes} minutes
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </ScrollArea>

                        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                            <DialogTrigger asChild>
                                <Button className="w-full mt-auto">
                                    <Plus className="mr-2 h-4 w-4" /> Schedule Session
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Add Practice Session</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="focus">Focus Area</Label>
                                        <Input
                                            id="focus"
                                            placeholder="e.g., C Major Scale, Syncopation"
                                            value={focus}
                                            onChange={e => setFocus(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="duration">Duration (minutes)</Label>
                                        <Input
                                            id="duration"
                                            type="number"
                                            value={duration}
                                            onChange={e => setDuration(e.target.value)}
                                        />
                                    </div>
                                    <Button onClick={handleAddSession} className="w-full">Save Session</Button>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </CardContent>
                </Card>

            </div>
        </div>
    );
}
