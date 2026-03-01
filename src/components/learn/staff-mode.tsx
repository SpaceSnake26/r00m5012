"use client";

import { NoteName } from "@/lib/types";
import { staffPositions } from "@/lib/utils/notes";

interface SimpleStaffProps {
    note: NoteName;
    octave?: 4 | 5; // C4 is middle C
}

export function SimpleStaff({ note, octave = 4 }: SimpleStaffProps) {
    // Staff logic for treble clef
    // Lines (bottom to top): E4, G4, B4, D5, F5
    // Spaces: F4, A4, C5, E5
    // Middle C is below the staff with one ledger line.

    // Let's use a simple 0-6 index for CDEFGAB.
    // We determine Y coordinate visually.

    const basePosition = staffPositions[note] || 0;
    const octaveOffset = (octave - 4) * 7;
    const totalPosition = basePosition + octaveOffset;

    // Position 0 = C4
    // Position 2 = E4 (bottom line of treble)
    // Distance between notes is half a staff space.
    const yOffset = -totalPosition * 10; // 10px per note step up
    const baseDotY = 100; // Middle C vertical position in our SVG

    const isSharp = note.includes("#");
    const isFlat = note.includes("b");

    const ledgerC4 = totalPosition === 0 || totalPosition === -1;
    const ledgerA5 = totalPosition >= 12; // A5 and above

    return (
        <div className="w-full flex justify-center bg-white dark:bg-zinc-800 rounded p-4 overflow-hidden border">
            <svg width="200" height="160" viewBox="0 0 200 160">
                {/* Treble lines (E4 to F5) */}
                {/* E4 is pos 2, G4=4, B4=6, D5=8, F5=10 */}
                {/* Y coordinates: top=20, 40, 60, 80, 100 */}
                {/* Let's map positions specifically: 
            F5 = 20
            D5 = 40
            B4 = 60
            G4 = 80
            E4 = 100
            C4 = 120
        */}
                <g stroke="currentColor" className="text-zinc-400 dark:text-zinc-500" strokeWidth="2">
                    <line x1="20" y1="20" x2="180" y2="20" /> {/* F5 */}
                    <line x1="20" y1="40" x2="180" y2="40" /> {/* D5 */}
                    <line x1="20" y1="60" x2="180" y2="60" /> {/* B4 */}
                    <line x1="20" y1="80" x2="180" y2="80" /> {/* G4 */}
                    <line x1="20" y1="100" x2="180" y2="100" /> {/* E4 */}
                </g>

                <g className="text-zinc-900 dark:text-zinc-100 fill-current">
                    {/* C4 ledger line */}
                    {ledgerC4 && <line x1="90" y1="120" x2="130" y2="120" stroke="currentColor" strokeWidth="2" />}

                    {/* Note representation */}
                    {/* Calculate dot Y based on pos. 
              C4(0)=120, D4(1)=110, E4(2)=100, F4(3)=90, G4(4)=80, A4(5)=70, B4(6)=60, C5(7)=50, D5(8)=40, E5(9)=30, F5(10)=20
          */}
                    <ellipse cx="110" cy={120 - totalPosition * 10} rx="12" ry="8" transform={`rotate(-15 110 ${120 - totalPosition * 10})`} />
                    <line x1="120" y1={120 - totalPosition * 10} x2="120" y2={120 - totalPosition * 10 - 35} stroke="currentColor" strokeWidth="2" />

                    {isSharp && <text x="75" y={120 - totalPosition * 10 + 5} fontSize="20" fontFamily="serif">#</text>}
                    {isFlat && <text x="75" y={120 - totalPosition * 10 + 5} fontSize="20" fontFamily="serif">b</text>}
                </g>
            </svg>
        </div>
    );
}
