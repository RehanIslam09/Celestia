// @/app/hooks/useStoryEngine.tsx
"use client";

import { useEffect, useState } from "react";

export type Scene =
    | { type: "title"; content: string; duration?: number }
    | { type: "text"; content: string; duration?: number }
    | { type: "godText"; content: string; duration?: number }
    | { type: "hypoText"; content: string; duration?: number }
    | { type: "narration"; content: string; typewriter?: boolean; duration?: number }
    | { type: "image"; image: any; duration?: number }
    | { type: "background"; image: any }
    | { type: "dialogue"; speaker: string; content: string }
    | { type: "choice"; choices: { label: string; next: number }[] }
    | { type: "endcard"; title: string; subtitle: string; actionText: string };

interface UseStoryEngineOptions {
    scenes: Scene[];
    onSceneChange?: (sceneIndex: number) => void;
}

export function useStoryEngine({ scenes, onSceneChange }: UseStoryEngineOptions) {
    const [phase, setPhase] = useState(0);
    const [background, setBackground] = useState<any | null>(null);
    const [startTyping, setStartTyping] = useState(false);
    const [canAdvance, setCanAdvance] = useState(false);
    const [autoMode, setAutoMode] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const currentScene = scenes[phase];
    const isChoice = currentScene?.type === "choice";
    const isEndCard = currentScene?.type === "endcard";

    // ===================== SCENE FLOW LOGIC =====================
    useEffect(() => {
        if (!currentScene) return;

        setStartTyping(false);
        setCanAdvance(false);

        const timers: ReturnType<typeof setTimeout>[] = [];

        onSceneChange?.(phase);

        // ---------- BACKGROUND SCENE ----------
        if (currentScene.type === "background") {
            setIsTransitioning(true);
            timers.push(
                setTimeout(() => {
                    setBackground(currentScene.image);
                    setIsTransitioning(false);
                    timers.push(setTimeout(() => setPhase((p) => p + 1), 600));
                }, 300)
            );
            return () => timers.forEach(clearTimeout);
        }

        // ---------- END CARD ----------
        if (isEndCard) {
            setAutoMode(false);
            setCanAdvance(true);
            return;
        }

        // ---------- CHOICE ----------
        if (isChoice) {
            setAutoMode(false);
            setCanAdvance(false);
            return;
        }

        // ---------- TITLE ----------
        if (currentScene.type === "title") {
            timers.push(setTimeout(() => setCanAdvance(true), 900));
            return () => timers.forEach(clearTimeout);
        }

        // ---------- NARRATION WITH TYPEWRITER ----------
        if (currentScene.type === "narration" && currentScene.typewriter) {
            timers.push(
                setTimeout(() => {
                    setStartTyping(true);
                    if (!autoMode) setCanAdvance(true);
                }, 1000)
            );
        }

        // ---------- DIALOGUE ----------
        if (currentScene.type === "dialogue") {
            timers.push(
                setTimeout(() => {
                    if (!autoMode) setCanAdvance(true);
                }, 700)
            );
        }

        // ---------- AUTO MODE (WITH DURATION) ----------
        if (autoMode && "duration" in currentScene && currentScene.duration) {
            timers.push(
                setTimeout(() => setPhase((p) => p + 1), currentScene.duration)
            );
        }

        // ---------- AUTO MODE DEFAULT FOR NARRATION ----------
        if (
            autoMode &&
            currentScene.type === "narration" &&
            !currentScene.duration
        ) {
            timers.push(setTimeout(() => setPhase((p) => p + 1), 4000));
        }

        // ---------- MANUAL MODE ADVANCE ----------
        if (
            !autoMode &&
            !(
                currentScene.type === "narration" &&
                currentScene.typewriter
            )
        ) {
            timers.push(setTimeout(() => setCanAdvance(true), 800));
        }

        return () => timers.forEach(clearTimeout);
    }, [phase, autoMode, isEndCard, isChoice, onSceneChange, scenes, currentScene]);

    // ===================== CLICK / KEY ADVANCE =====================
    useEffect(() => {
        if (!canAdvance || isEndCard || isChoice) return;

        const advance = () => {
            setPhase((p) => Math.min(p + 1, scenes.length - 1));
            setCanAdvance(false);
        };

        const onClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest("button, input, textarea, select")) return;
            advance();
        };

        const onKey = (e: KeyboardEvent) => {
            if (e.key === " " || e.key === "Enter") {
                e.preventDefault();
                advance();
            }
        };

        window.addEventListener("click", onClick);
        window.addEventListener("keydown", onKey);

        return () => {
            window.removeEventListener("click", onClick);
            window.removeEventListener("keydown", onKey);
        };
    }, [canAdvance, isEndCard, isChoice, scenes.length]);

    // ===================== NAVIGATION HELPERS =====================
    const goToPhase = (newPhase: number) => {
        setPhase(newPhase);
        setCanAdvance(false);
        setStartTyping(false);
    };

    const goBack = () => {
        const newPhase = Math.max(0, phase - 1);
        setPhase(newPhase);
        setCanAdvance(false);
        setStartTyping(false);

        const prevScene = scenes[newPhase];

        if (prevScene && prevScene.type === "background") {
            setBackground(prevScene.image);
        } else {
            for (let i = newPhase; i >= 0; i--) {
                const scene = scenes[i];
                if (scene && scene.type === "background") {
                    setBackground(scene.image);
                    break;
                }
            }
        }
    };

    const toggleAuto = () => setAutoMode((v) => !v);

    return {
        phase,
        currentScene,
        background,
        startTyping,
        canAdvance,
        autoMode,
        isTransitioning,
        isChoice,
        isEndCard,
        goToPhase,
        goBack,
        toggleAuto,
    };
}
