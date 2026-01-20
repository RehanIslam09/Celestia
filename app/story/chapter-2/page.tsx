// @/app/story/chapter-2/page.tsx
"use client";

import { useStoryEngine, type Scene } from "@/app/hooks/useStoryEngine";
import { SceneRenderer } from "@/app/components/StoryScenes";
import { StoryLayout } from "@/app/components/StoryLayout";

// Images
import sceneCamp from "@/app/assets/chapter-2/sceneCamp.png";
import sceneCapitalBurning from "@/app/assets/chapter-2/capital-burning.png";
import sceneKnightsBattle from "@/app/assets/chapter-2/knights-battle.png";
import sceneRoadToCapital from "@/app/assets/chapter-2/road-to-capital.png";
import sceneDragonBattle from "@/app/assets/chapter-2/dragon-battle.png";
import sceneCapitalAftermath from "@/app/assets/chapter-2/capital-aftermath.png";

const scenes: Scene[] = [
    // ============== TITLE ==============
    {
        type: "title",
        content: "Chapter II — A Hand in the Snow",
    },

    // ============== MOUNTAIN CAMP ==============
    { type: "background", image: sceneCamp },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "Hey—don't move like that! Snow's not done with you yet.",
    },
    {
        type: "dialogue",
        speaker: "Traveler",
        content: "…You pulled me out?",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "Obviously! You were halfway buried. Any later and you'd be an ice sculpture.",
    },
    {
        type: "narration",
        content: "She smiled like this was nothing. Like saving a life was just another chore.",
    },

    // ============== FIRST CHOICE (Index 6) ==============
    {
        type: "choice",
        choices: [
            { label: "Thank her quietly.", next: 7 },
            { label: "Ask who she is.", next: 11 },
        ],
    },

    // ============== PATH 1: THANK (Index 7-10) ==============
    {
        type: "dialogue",
        speaker: "Traveler",
        content: "…Thank you. Truly.",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "Don't mention it! Name's Hypo! Scout, rescuer, professional snow-hater.",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "And you? You don't look like a mountain climber.",
    },
    {
        type: "dialogue",
        speaker: "Traveler",
        content: "I'm just… passing through.",
    },

    // ============== PATH 2: ASK WHO (Index 11-14) ==============
    {
        type: "dialogue",
        speaker: "Traveler",
        content: "Who are you?",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "Name's Hypo! Scout, rescuer, professional snow-hater.",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "And you? You don't look like a mountain climber.",
    },
    {
        type: "dialogue",
        speaker: "Traveler",
        content: "I'm just… passing through.",
    },

    // ============== CONVERGED PATH (Index 15+) ==============
    {
        type: "dialogue",
        speaker: "Traveler",
        content: "Why are you so far from the capital?",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "Because Dainstad doesn't need another sword right now.",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "It needs someone to save the people running away from it.",
    },

    // ============== CAPITAL IN FLAMES ==============
    { type: "background", image: sceneCapitalBurning },
    {
        type: "narration",
        content: "Flames swallowed stone. Smoke drowned the stars.",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "A dragon came three nights ago. No warning. Just fire.",
    },
    {
        type: "dialogue",
        speaker: "Traveler",
        content: "A dragon…?",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "Big. Old. Angry. Pick your nightmare.",
    },

    // ============== KNIGHTS LOSING ==============
    { type: "background", image: sceneKnightsBattle },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "The Knights are holding the gates—but barely.",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "Steel cracks. Shields melt. Courage only goes so far.",
    },
    {
        type: "narration",
        content: "She spoke fast, like slowing down would make it real.",
    },

    // ============== SECOND CHOICE (Index 27) ==============
    {
        type: "choice",
        choices: [
            { label: "Ask about the dragon.", next: 28 },
            { label: "Ask about the people fleeing.", next: 31 },
        ],
    },

    // ============== PATH 1: DRAGON (Index 28-30) ==============
    {
        type: "dialogue",
        speaker: "Traveler",
        content: "What kind of dragon does this?",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "The kind that doesn't stop once it starts.",
    },
    {
        type: "dialogue",
        speaker: "Traveler",
        content: "Then I'll go to Dainstad.",
    },

    // ============== PATH 2: PEOPLE (Index 31-33) ==============
    {
        type: "dialogue",
        speaker: "Traveler",
        content: "And the people?",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "Scattered. Terrified. Lost in the snow.",
    },
    {
        type: "dialogue",
        speaker: "Traveler",
        content: "Then I'll go to Dainstad.",
    },

    // ============== CONVERGED PATH (Index 34+) ==============
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "You're injured, under-equipped, and reckless.",
    },
    {
        type: "dialogue",
        speaker: "Hypo",
        content: "…Which somehow makes you perfect.",
    },

    // ============== JOURNEY ==============
    { type: "background", image: sceneRoadToCapital },
    {
        type: "narration",
        content: "Snow gave way to ash as the capital drew near.",
    },

    // ============== DRAGON BATTLE ==============
    { type: "background", image: sceneDragonBattle },
    {
        type: "narration",
        content: "The dragon roared. The city answered with silence.",
    },
    {
        type: "narration",
        content: "Fire met resolve. One of them broke.",
    },

    // ============== AFTERMATH ==============
    { type: "background", image: sceneCapitalAftermath },
    {
        type: "dialogue",
        speaker: "Lady Janjay",
        content: "Dainstad stands because you stood first.",
    },
    {
        type: "dialogue",
        speaker: "Traveler",
        content: "I'm looking for someone. Tholindis.",
    },
    {
        type: "dialogue",
        speaker: "Lady Janjay",
        content: "…Then your road grows darker from here.",
    },

    // ============== END ==============
    {
        type: "endcard",
        title: "Chapter II Complete",
        subtitle: "A City Saved. A Truth Approaches.",
        actionText: "Continue to Chapter III",
    },
];

export default function ChapterTwoPage() {
    const {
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
    } = useStoryEngine({ scenes });

    return (
        <StoryLayout
            background={background}
            isTransitioning={isTransitioning}
            autoMode={autoMode}
            canAdvance={canAdvance}
            isChoice={isChoice}
            isEndCard={isEndCard}
            phase={phase}
            currentScene={currentScene}
            onToggleAuto={toggleAuto}
            onBack={goBack}
        >
            {/* Render choice with Genshin-style UI */}
            {isChoice && currentScene.type === "choice" ? (
                <div
                    className="absolute bottom-24 w-full flex flex-col items-center gap-3 z-30 px-4
                        animate-in fade-in slide-in-from-bottom-4 duration-500"
                >
                    {currentScene.choices.map((choice, i) => (
                        <button
                            key={i}
                            onClick={(e) => {
                                e.stopPropagation();
                                goToPhase(choice.next);
                            }}
                            style={{ animationDelay: `${i * 100}ms` }}
                            className="
                group relative
                w-full max-w-2xl
                px-6 py-4
                bg-gradient-to-r from-black/90 via-black/80 to-black/90
                backdrop-blur-xl
                border-2 border-yellow-400/30
                rounded-lg
                text-left text-lg
                transition-all duration-300 ease-out
                hover:border-yellow-400/80
                hover:bg-gradient-to-r hover:from-yellow-400/10 hover:via-yellow-400/5 hover:to-yellow-400/10
                hover:scale-[1.02]
                hover:shadow-[0_0_30px_rgba(250,204,21,0.3)]
                active:scale-[0.98]
                animate-in fade-in slide-in-from-bottom-2
              "
                        >
                            {/* Choice number indicator */}
                            <span
                                className="absolute -left-3 top-1/2 -translate-y-1/2
                              w-7 h-7 rounded-full
                              bg-gradient-to-br from-yellow-400/20 to-yellow-600/20
                              border-2 border-yellow-400/50
                              flex items-center justify-center
                              text-xs font-bold text-yellow-400
                              group-hover:bg-gradient-to-br group-hover:from-yellow-400 group-hover:to-yellow-500
                              group-hover:text-black group-hover:border-yellow-300
                              transition-all duration-300
                              shadow-lg group-hover:shadow-yellow-400/50"
                            >
                {i + 1}
              </span>

                            {/* Choice text */}
                            <span
                                className="block pl-5 text-white/90 group-hover:text-yellow-50
                               transition-colors duration-300 font-medium"
                            >
                {choice.label}
              </span>

                            {/* Hover arrow indicator */}
                            <span
                                className="absolute right-5 top-1/2 -translate-y-1/2
                              opacity-0 group-hover:opacity-100
                              transform translate-x-0 group-hover:translate-x-1
                              transition-all duration-300
                              text-yellow-400 text-xl font-bold
                              drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]"
                            >
                →
              </span>

                            {/* Glow effect on hover */}
                            <div
                                className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100
                              bg-gradient-to-r from-yellow-400/5 via-yellow-400/10 to-yellow-400/5
                              transition-opacity duration-300 pointer-events-none"
                            />
                        </button>
                    ))}
                </div>
            ) : (
                <SceneRenderer
                    scene={currentScene}
                    startTyping={startTyping}
                    onEndCardClick={() => {
                        console.log("Chapter 3 not yet implemented");
                    }}
                />
            )}
        </StoryLayout>
    );
}