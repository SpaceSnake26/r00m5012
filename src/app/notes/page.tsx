"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { JournalNote } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format } from "date-fns";
import { Plus, Trash2, Edit3 } from "lucide-react";

export default function NotesPage() {
    const { journalNotes, addJournalNote, updateJournalNote, deleteJournalNote } = useAppStore();

    const [activeNoteId, setActiveNoteId] = useState<string | null>(journalNotes[0]?.id || null);
    const activeNote = journalNotes.find(n => n.id === activeNoteId);

    const handleCreateNote = () => {
        const newNote: JournalNote = {
            id: crypto.randomUUID(),
            title: "New Note",
            content: "",
            tags: [],
            createdAt: Date.now(),
            updatedAt: Date.now(),
        };
        addJournalNote(newNote);
        setActiveNoteId(newNote.id);
    };

    const handleUpdate = (updates: Partial<JournalNote>) => {
        if (!activeNoteId) return;
        updateJournalNote(activeNoteId, updates);
    };

    const handleDelete = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        deleteJournalNote(id);
        if (activeNoteId === id) {
            setActiveNoteId(null);
        }
    };

    return (
        <div className="flex h-[calc(100vh-4rem)] p-4 md:p-6 gap-6 max-w-7xl mx-auto">
            {/* Sidebar List */}
            <div className="w-1/3 min-w-[300px] flex flex-col bg-background border rounded-lg overflow-hidden flex-shrink-0">
                <div className="p-4 border-b flex justify-between items-center bg-card">
                    <h2 className="font-semibold px-2">Your Notes</h2>
                    <Button variant="ghost" size="icon" onClick={handleCreateNote} title="New Note">
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
                <ScrollArea className="flex-1">
                    <div className="flex flex-col p-2 gap-1">
                        {journalNotes.length === 0 && (
                            <div className="text-center p-8 text-muted-foreground text-sm">
                                No notes found. Create one!
                            </div>
                        )}
                        {journalNotes.map(note => (
                            <div
                                key={note.id}
                                onClick={() => setActiveNoteId(note.id)}
                                className={`text-left p-3 rounded-md transition-colors flex justify-between group cursor-pointer ${activeNoteId === note.id ? "bg-accent text-accent-foreground" : "hover:bg-muted"
                                    }`}
                            >
                                <div className="flex-1 overflow-hidden">
                                    <div className="font-medium truncate">{note.title || "Untitled"}</div>
                                    <div className="text-xs text-muted-foreground mt-1 truncate">
                                        {format(new Date(note.createdAt), "MMM d, yyyy")}
                                    </div>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="opacity-0 group-hover:opacity-100 h-8 w-8 text-destructive"
                                    onClick={(e) => handleDelete(e, note.id)}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </div>

            {/* Editor Area */}
            <div className="flex-1 flex flex-col bg-background border rounded-lg overflow-hidden">
                {activeNote ? (
                    <div className="flex flex-col h-full">
                        <div className="p-4 border-b flex items-center bg-card">
                            <Input
                                value={activeNote.title}
                                onChange={(e) => handleUpdate({ title: e.target.value })}
                                className="text-xl font-bold border-transparent shadow-none hover:border-input focus-visible:ring-0 px-0 rounded-none bg-transparent"
                                placeholder="Note Title"
                            />
                        </div>
                        <div className="flex-1 p-4">
                            <Textarea
                                value={activeNote.content}
                                onChange={(e) => handleUpdate({ content: e.target.value })}
                                placeholder="Start writing..."
                                className="w-full h-full resize-none border-0 shadow-none focus-visible:ring-0 p-0"
                            />
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
                        <Edit3 className="h-12 w-12 mb-4 opacity-20" />
                        <p>Select a note or create a new one.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
