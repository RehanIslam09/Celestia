// @/app/components/StoryLayout.tsx
"use client";

import Image from "next/image";
import type { ReactNode } from "react";

interface StoryLayoutProps {
    background?: any;
    isTransitioning: boolean;
    autoMode: boolean;
    canAdvance: boolean;
    isChoice: boolean;
    isEndCard: boolean;
    phase: number;
    currentScene?: any;
    onToggleAuto: () => void;
    onBack: () => void;
    children: ReactNode;
}

export function StoryLayout({
                                background,
                                isTransitioning,
                                autoMode,
                                canAdvance,
                                isChoice,
                                isEndCard,
                                phase,
                                onToggleAuto,
                                onBack,
                                children,
                            }: StoryLayoutProps) {
    return (
        <main className="relative min-h-screen bg-black text-white overflow-hidden">
            {/* BACKGROUND */}
            <div className="absolute inset-0">
                {background && (
                    <>
                        <Image
                            src={background}
                            alt="Chapter background"
                            fill
                            className={`object-cover transition-all duration-700 ease-out ${
                                isTransitioning ? "opacity-0 scale-105" : "opacity-90 scale-100"
                            }`}
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40
                            transition-opacity duration-700" />
                    </>
                )}
                <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* AUTO BUTTON */}
            {!isEndCard && (
                <button
                    onClick={onToggleAuto}
                    className={`
            absolute top-6 left-6 z-50
            px-4 py-2 rounded-md
            text-sm font-semibold tracking-widest
            border backdrop-blur-md
            hover:scale-105 transition-all
            ${
                        autoMode
                            ? "bg-yellow-400 text-black border-yellow-400"
                            : "bg-black/50 text-white border-white/30"
                    }
          `}
                >
                    AUTO
                </button>
            )}

            {/* BACK BUTTON */}
            <button
                onClick={onBack}
                disabled={phase === 0}
                className={`
          absolute top-6 right-6 z-50
          px-4 py-2 rounded-md
          text-sm font-semibold tracking-widest
          border backdrop-blur-md transition-all
          ${
                    phase === 0
                        ? "opacity-30 cursor-not-allowed"
                        : "bg-black/50 text-white border-white/30 hover:scale-105"
                }
        `}
            >
                BACK
            </button>

            {/* SCENE CONTENT */}
            <div className="absolute inset-0 flex items-center justify-center text-center">
                {children}
            </div>

            {/* CONTINUE INDICATOR */}
            {canAdvance && !isChoice && !isEndCard && (
                <div
                    className="absolute bottom-6 w-full flex flex-col items-center
                     text-yellow-400/90 font-semibold tracking-wider text-sm
                     animate-pulse select-none
                     animate-in fade-in slide-in-from-bottom-2 duration-500"
                >
          <span className="drop-shadow-[0_2px_8px_rgba(250,204,21,0.5)]">
            Click to continue
          </span>
                    <span className="mt-1 text-lg animate-bounce drop-shadow-[0_2px_8px_rgba(250,204,21,0.5)]">
            ◆
          </span>
                </div>
            )}
        </main>
    );
}