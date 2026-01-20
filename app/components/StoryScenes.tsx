// @/app/components/StoryScenes.tsx
"use client";

import Image from "next/image";
import { cinzel, cormorant } from "@/app/fonts";
import Typewriter from "@/app/components/Typewriter";
import type { Scene } from "@/app/hooks/useStoryEngine";

interface SceneRendererProps {
    scene: Scene;
    startTyping: boolean;
    onEndCardClick?: () => void;
}

export function SceneRenderer({ scene, startTyping, onEndCardClick }: SceneRendererProps) {
    switch (scene.type) {
        case "title":
            return (
                <h1 className={`${cinzel.className} text-4xl md:text-5xl tracking-widest`}>
                    {scene.content}
                </h1>
            );

        case "text":
            return (
                <p className={`${cormorant.className} text-2xl md:text-3xl max-w-xl`}>
                    {scene.content}
                </p>
            );

        case "godText":
            return (
                <p
                    className={`
            ${cinzel.className}
            text-3xl md:text-4xl max-w-2xl
            tracking-widest
            text-red-500
            drop-shadow-[0_0_25px_rgba(255,0,0,0.6)]
            uppercase
          `}
                >
                    {scene.content}
                </p>
            );

        case "hypoText":
            return (
                <p
                    className={`
            ${cormorant.className}
            text-2xl md:text-3xl max-w-2xl
            tracking-wide
            text-sky-300
            drop-shadow-[0_0_20px_rgba(120,180,255,0.35)]
            italic
          `}
                >
                    {scene.content}
                </p>
            );

        case "narration":
            return startTyping ? (
                <DialogueBox key="narration-box">
                    <Typewriter
                        key={`narration-${scene.content.substring(0, 20)}`}
                        text={scene.content}
                        speed={scene.typewriter ? 35 : 28}
                        className={`${cormorant.className} text-xl md:text-2xl max-w-4xl leading-relaxed ${
                            scene.typewriter ? "" : "italic"
                        }`}
                    />
                </DialogueBox>
            ) : null;

        case "dialogue":
            return (
                <DialogueBox key="dialogue-box" speaker={scene.speaker}>
                    <Typewriter
                        key={`dialogue-${scene.speaker}-${scene.content.substring(0, 20)}`}
                        text={scene.content}
                        speed={30}
                        className={`${cormorant.className} text-2xl leading-relaxed`}
                    />
                </DialogueBox>
            );

        case "image":
            return (
                <div className="absolute inset-0 bg-black">
                    <Image
                        src={scene.image}
                        alt="Story scene"
                        fill
                        className="object-cover opacity-90"
                        priority
                    />
                </div>
            );

        case "choice":
            return (
                <div className="absolute bottom-32 w-full flex flex-col items-center gap-4 z-30">
                    {scene.choices.map((c, i) => (
                        <button
                            key={i}
                            onClick={() => {}} // Handled by parent
                            className="
                px-8 py-3 min-w-[360px]
                bg-black/80 backdrop-blur-md
                border border-yellow-400/40
                rounded-xl text-lg
                hover:bg-yellow-400/10 hover:scale-105
                transition-all
              "
                        >
                            {c.label}
                        </button>
                    ))}
                </div>
            );

        case "endcard":
            return (
                <div
                    onClick={onEndCardClick}
                    className="absolute inset-0 bg-black flex flex-col
                     items-center justify-center text-center gap-6
                     cursor-pointer"
                >
                    <h1
                        className={`${cinzel.className} text-4xl md:text-5xl tracking-widest
              text-yellow-400
              drop-shadow-[0_0_30px_rgba(255,215,120,0.6)]`}
                    >
                        {scene.title}
                    </h1>

                    <p className={`${cormorant.className} text-xl text-yellow-300/80`}>
                        {scene.subtitle}
                    </p>

                    <div
                        className="mt-10 flex flex-col items-center
                       text-yellow-400 font-semibold tracking-widest
                       animate-pulse"
                    >
                        <span>{scene.actionText}</span>
                        <span className="mt-2 animate-bounce">◆</span>
                    </div>
                </div>
            );

        default:
            return null;
    }
}

interface DialogueBoxProps {
    speaker?: string;
    children: React.ReactNode;
}

export function DialogueBox({ speaker, children }: DialogueBoxProps) {
    return (
        <div className="absolute bottom-20 w-full px-6 z-20 animate-in slide-in-from-bottom-4 fade-in duration-300">
            <div
                className="max-w-6xl mx-auto rounded-2xl
          bg-gradient-to-br from-black/80 via-black/70 to-black/80
          backdrop-blur-xl
          border border-yellow-400/40
          shadow-[0_0_60px_rgba(0,0,0,0.9),0_0_30px_rgba(250,204,21,0.1)]
          p-6
          transition-all duration-300"
            >
                {speaker && (
                    <div className="mb-3 text-yellow-400 font-semibold tracking-widest uppercase text-sm
                          animate-in fade-in slide-in-from-left-2 duration-200">
                        {speaker}
                    </div>
                )}
                <div className="animate-in fade-in duration-150 delay-100">
                    {children}
                </div>
            </div>
        </div>
    );
}