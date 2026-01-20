"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { cinzel, cormorant } from "@/app/fonts";
import Typewriter from "@/app/components/Typewriter";

// 🔹 Chapter 1 image
import scene1 from "@/public/scene1.png";

/* --------------------------------------------------
   CHAPTER 1 SCENES
-------------------------------------------------- */

const scenes = [
    {
        type: "title",
        content: "CHAPTER III",
        duration: 3000,
    },
    {
        type: "text",
        content: "In a world where echoes never fade, every step carries a memory.",
        duration: 3000,
    },
    {
        type: "text",
        content: "And some stories are not written… they are survived.",
        duration: 3000,
    },
    {
        type: "narration",
        content:
            "The night was colder than I remembered. Snow whispered beneath my boots as the world stood still, waiting for me to move.",
        typewriter: true,
        duration: 10000,
    },
    {
        type: "image",
        image: scene1,
        duration: 4000,
    },
    {
        type: "endcard",
        title: "Chapter III Complete",
        subtitle: "This is only the beginning.",
        actionText: "Continue to Chapter IV",
    },
];

/* --------------------------------------------------
   CHAPTER 1 PAGE
-------------------------------------------------- */

export default function ChapterOnePage() {
    const router = useRouter();

    const [phase, setPhase] = useState(0);
    const [startTyping, setStartTyping] = useState(false);
    const [canAdvance, setCanAdvance] = useState(false);
    const [autoMode, setAutoMode] = useState(false);

    const currentScene = scenes[phase];
    const isEndCard = currentScene?.type === "endcard";

    /* --------------------------------------------------
       SCENE FLOW LOGIC
    -------------------------------------------------- */

    useEffect(() => {
        if (!currentScene) return;

        setStartTyping(false);
        setCanAdvance(false);

        let timers: NodeJS.Timeout[] = [];

        // END CARD: stop auto, allow click immediately
        if (isEndCard) {
            setAutoMode(false);
            return;
        }

        // Start typewriter after fade-in
        if (currentScene.type === "narration" && currentScene.typewriter) {
            timers.push(
                setTimeout(() => {
                    setStartTyping(true);
                    if (!autoMode) setCanAdvance(true);
                }, 1000)
            );
        }

        // AUTO MODE progression
        if (autoMode && currentScene.duration) {
            timers.push(
                setTimeout(
                    () => setPhase((p) => p + 1),
                    currentScene.duration
                )
            );
        }

        // MANUAL MODE (non-narration)
        if (!autoMode && currentScene.type !== "narration") {
            timers.push(
                setTimeout(() => setCanAdvance(true), 800)
            );
        }

        return () => timers.forEach(clearTimeout);
    }, [phase, autoMode, isEndCard, currentScene]);

    /* --------------------------------------------------
       CLICK / SPACE HANDLING
    -------------------------------------------------- */

    useEffect(() => {
        // Endcard handles its own click
        if (!canAdvance || isEndCard) return;

        const advance = () => {
            setPhase((p) => p + 1);
            setCanAdvance(false);
        };

        const onKey = (e: KeyboardEvent) => {
            if (e.key === " " || e.key === "Enter") advance();
        };

        window.addEventListener("click", advance);
        window.addEventListener("keydown", onKey);

        return () => {
            window.removeEventListener("click", advance);
            window.removeEventListener("keydown", onKey);
        };
    }, [canAdvance, isEndCard]);

    /* --------------------------------------------------
       SCENE RENDERER
    -------------------------------------------------- */

    const renderScene = (scene: any) => {
        switch (scene.type) {
            case "title":
                return (
                    <h1 className={`${cinzel.className} text-4xl tracking-widest`}>
                        {scene.content}
                    </h1>
                );

            case "text":
                return (
                    <p className={`${cormorant.className} text-2xl max-w-xl`}>
                        {scene.content}
                    </p>
                );

            case "narration":
                return startTyping ? (
                    <Typewriter
                        text={scene.content}
                        speed={35}
                        className={`${cormorant.className} text-xl max-w-2xl leading-relaxed`}
                    />
                ) : null;

            case "image":
                return (
                    <div className="absolute inset-0 bg-black">
                        <Image
                            src={scene.image}
                            alt="Chapter 1 scene"
                            fill
                            className="object-cover opacity-90"
                            priority
                        />
                    </div>
                );

            case "endcard":
                return (
                    <div
                        onClick={() => router.push("/story/chapter-4")}
                        className="absolute inset-0 bg-black flex flex-col
                                   items-center justify-center text-center gap-6
                                   cursor-pointer"
                    >
                        <h1
                            className={`${cinzel.className} text-5xl tracking-widest
                            text-yellow-400
                            drop-shadow-[0_0_30px_rgba(255,215,120,0.6)]`}
                        >
                            {scene.title}
                        </h1>

                        <p className={`${cormorant.className} text-xl text-yellow-300/80`}>
                            {scene.subtitle}
                        </p>

                        <div className="mt-10 flex flex-col items-center
                                        text-yellow-400 font-semibold tracking-widest
                                        animate-pulse">
                            <span>{scene.actionText}</span>
                            <span className="mt-2 animate-bounce">◆</span>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    /* --------------------------------------------------
       RENDER
    -------------------------------------------------- */

    return (
        <main className="relative min-h-screen bg-black text-white overflow-hidden">

            {/* AUTO BUTTON (hidden on endcard) */}
            {!isEndCard && (
                <button
                    onClick={() => setAutoMode((v) => !v)}
                    className={`
                        absolute top-6 left-6 z-50
                        px-4 py-2 rounded-md
                        text-sm font-semibold tracking-widest
                        border
                        ${
                        autoMode
                            ? "bg-yellow-400 text-black border-yellow-400"
                            : "bg-black/50 text-white border-white/30"
                    }
                        backdrop-blur-md
                        hover:scale-105 transition-all
                    `}
                >
                    AUTO
                </button>
            )}

            {/* SCENES */}
            {scenes.map((scene, index) => (
                <div
                    key={index}
                    className={`
                        absolute inset-0
                        flex items-center justify-center text-center
                        transition-opacity duration-1000
                        ${
                        index === phase
                            ? "opacity-100"
                            : "opacity-0 pointer-events-none"
                    }
                    `}
                >
                    {renderScene(scene)}
                </div>
            ))}

            {/* GLOBAL CONTINUE (NOT FOR ENDCARD) */}
            {canAdvance && !isEndCard && (
                <div className="absolute bottom-8 w-full flex flex-col items-center
                                text-yellow-400 font-semibold tracking-wide
                                animate-pulse select-none">
                    <span>Click to continue</span>
                    <span className="mt-1 animate-bounce">◆</span>
                </div>
            )}
        </main>
    );
}
