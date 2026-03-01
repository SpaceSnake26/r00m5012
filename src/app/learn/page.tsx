import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Disc2, Ear, Fingerprint } from "lucide-react";

export default function LearnHubPage() {
    return (
        <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Learn Hub</h1>
                <p className="text-muted-foreground">Pick a module to drill and improve your skills.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="border-primary/50 flex flex-col">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <GraduationCap className="h-5 w-5 text-primary" />
                            Notes Trainer
                        </CardTitle>
                        <CardDescription>Master the staff and fretboard/keys.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-1 gap-4">
                        <p className="text-sm flex-1">
                            Practice identifying notes on the staff, or use flashcards to find notes on the piano.
                            Supports multiple naming systems and difficulty stages.
                        </p>
                        <Button asChild className="w-full">
                            <Link href="/learn/notes">Start Module</Link>
                        </Button>
                    </CardContent>
                </Card>

                {/* Placeholder / Future modules */}
                <Card className="opacity-70 flex flex-col">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-muted-foreground">
                            <Ear className="h-5 w-5" />
                            Ear Training (Soon)
                        </CardTitle>
                        <CardDescription>Identify intervals and chords by ear.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-1 gap-4">
                        <p className="text-sm flex-1">
                            Train your relative pitch. Identify major vs minor, specific intervals, and complex chord extensions.
                        </p>
                        <Button disabled variant="outline" className="w-full">
                            Coming Soon
                        </Button>
                    </CardContent>
                </Card>

                <Card className="opacity-70 flex flex-col">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-muted-foreground">
                            <Disc2 className="h-5 w-5" />
                            Rhythm Reading (Soon)
                        </CardTitle>
                        <CardDescription>Clap back the rhythm.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-1 gap-4">
                        <p className="text-sm flex-1">
                            Read rhythmic notation and tap the spacebar in time with the metronome.
                        </p>
                        <Button disabled variant="outline" className="w-full">
                            Coming Soon
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
