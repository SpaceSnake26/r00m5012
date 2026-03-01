"use client";

import { useState } from "react";
import { NoteName } from "@/lib/types";

interface InteractiveStaffProps {
    onNotePlaced: (position: number) => void;
    placedPosition?: number | null;
    showFeedback?: 'idle' | 'correct' | 'incorrect';
    correctPosition?: number;
}

export function InteractiveStaff({ onNotePlaced, placedPosition, showFeedback, correctPosition }: InteractiveStaffProps) {

    // Hitbox array from position -2 (A3) to 13 (B5) for plenty of range
    const hitboxes = Array.from({ length: 16 }, (_, i) => i - 2).reverse();

    // Helper to determine dot Y
    const getDotY = (pos: number) => 120 - pos * 10;

    return (
        <div className="w-full flex justify-center bg-white dark:bg-zinc-800 rounded p-4 overflow-hidden border">
            <svg width="250" height="200" viewBox="0 0 250 200" className="relative group">

                {/* Treble lines (E4=100, G4=80, B4=60, D5=40, F5=20) */}
                <g stroke="currentColor" className="text-zinc-400 dark:text-zinc-500" strokeWidth="2" pointerEvents="none">
                    <line x1="20" y1="20" x2="230" y2="20" /> {/* F5 */}
                    <line x1="20" y1="40" x2="230" y2="40" /> {/* D5 */}
                    <line x1="20" y1="60" x2="230" y2="60" /> {/* B4 */}
                    <line x1="20" y1="80" x2="230" y2="80" /> {/* G4 */}
                    <line x1="20" y1="100" x2="230" y2="100" /> {/* E4 */}
                </g>

                {/* Hitboxes for interactivity */}
                {hitboxes.map((pos) => {
                    const yCenter = getDotY(pos);
                    return (
                        <g key={`hitbox-${pos}`} onClick={() => onNotePlaced(pos)} className="cursor-pointer">
                            {/* Invisible larger rect for easy clicking/hovering */}
                            <rect
                                x="50" y={yCenter - 5} width="150" height="10"
                                fill="transparent"
                                className="hover:fill-zinc-300/30 dark:hover:fill-zinc-500/30 transition-colors"
                            />
                        </g>
                    );
                })}

                {/* Ledger lines to show when hovering or holding a note */}
                <g stroke="currentColor" className="text-zinc-400 dark:text-zinc-500" strokeWidth="2" pointerEvents="none">
                    {placedPosition !== undefined && placedPosition !== null && (
                        <>
                            {(placedPosition <= 0) && <line x1="100" y1="120" x2="150" y2="120" />}
                            {(placedPosition <= -2) && <line x1="100" y1="140" x2="150" y2="140" />}
                            {(placedPosition >= 12) && <line x1="100" y1="0" x2="150" y2="0" />}
                        </>
                    )}
                </g>

                {/* Render Placed Note */}
                {placedPosition !== undefined && placedPosition !== null && (
                    <g className={
                        showFeedback === 'correct' ? 'text-green-500 fill-green-500' :
                            showFeedback === 'incorrect' ? 'text-amber-500 fill-amber-500' :
                                'text-zinc-900 fill-zinc-900 dark:text-zinc-100 dark:fill-zinc-100'
                    } pointerEvents="none">
                        <ellipse cx="125" cy={getDotY(placedPosition)} rx="12" ry="8" transform={`rotate(-15 125 ${getDotY(placedPosition)})`} />
                        <line x1="135" y1={getDotY(placedPosition)} x2="135" y2={getDotY(placedPosition) - 35} stroke="currentColor" strokeWidth="2" />
                    </g>
                )}

                {/* Render Correct Note on Incorrect Answer */}
                {showFeedback === 'incorrect' && correctPosition !== undefined && (
                    <g className="text-green-500 fill-green-500 opacity-60" pointerEvents="none">
                        {(correctPosition <= 0) && <line x1="100" y1="120" x2="150" y2="120" strokeWidth="2" stroke="currentColor" />}
                        {(correctPosition >= 12) && <line x1="100" y1="0" x2="150" y2="0" strokeWidth="2" stroke="currentColor" />}
                        <ellipse cx="125" cy={getDotY(correctPosition)} rx="12" ry="8" transform={`rotate(-15 125 ${getDotY(correctPosition)})`} />
                        <line x1="135" y1={getDotY(correctPosition)} x2="135" y2={getDotY(correctPosition) - 35} stroke="currentColor" strokeWidth="2" />
                    </g>
                )}

            </svg>
        </div>
    );
}
