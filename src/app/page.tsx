import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Music, Calendar } from "lucide-react";

export default function Home() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">Welcome to your Practice Room</h1>
        <p className="text-muted-foreground text-lg">Pick an instrument, run some drills, or plan your next session.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              Notes Trainer
            </CardTitle>
            <CardDescription>Master the fretboard and staff.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <p className="text-sm">Practice identifying notes on the staff or naming them via flashcards.</p>
              <Button asChild>
                <Link href="/learn/notes">Start Training</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Music className="h-5 w-5 text-primary" />
              Music Tools
            </CardTitle>
            <CardDescription>Metronome and Piano.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <p className="text-sm">Quickly reference a note or keep the beat with the built-in metronome.</p>
              <Button asChild variant="secondary">
                <Link href="/music">Open Tools</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Next Session
            </CardTitle>
            <CardDescription>Your upcoming practice plan.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <p className="text-sm">No sessions scheduled for today. Plan ahead to keep your streak alive!</p>
              <Button asChild variant="outline">
                <Link href="/calendar">View Calendar</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
