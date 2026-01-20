// @/app/story/chapter-1/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { useStoryEngine } from "@/app/hooks/useStoryEngine";
import { SceneRenderer } from "@/app/components/StoryScenes";
import { StoryLayout } from "@/app/components/StoryLayout";

// Images
import sceneArrival from "@/app/assets/chapter-1/sceneArrival.png";
import sceneGod from "@/app/assets/chapter-1/sceneGod.png";
import sceneFall from "@/app/assets/chapter-1/sceneFall.png";
import sceneMountain from "@/app/assets/chapter-1/sceneMountain.png";
import sceneHypo from "@/app/assets/chapter-1/sceneHypo.png";
import sceneDandelions from "@/app/assets/chapter-1/sceneDandelions.png";

const scenes = [
    {
        type: "title" as const,
        content: "Chapter I — The Fall of a Traveler",
        duration: 3500,
    },
    {
        type: "text" as const,
        content:
            "I come from a sky that does not exist here. Worlds pass beneath my feet like dreams passing by the minds in endless sleep, well some burn, some bloom, but.. some fade quietly into the silence.",
        duration: 3000,
    },
    {
        type: "narration" as const,
        content:
            "I am a traveler. A descender. One who walks between realities, I'm not here to rule them, but to understand them. And carry the stories of far of lands to my homeland.",
        typewriter: true,
        duration: 9000,
    },
    {
        type: "text" as const,
        content:
            "There was once a promise I made beneath a dying star. When my journey was over, I would return home… and take her to see the Sea of Dandelions.",
        duration: 3000,
    },
    {
        type: "image" as const,
        image: sceneDandelions,
        duration: 5000,
    },
    {
        type: "text" as const,
        content:
            "A place where the wind sings, and the horizon never ends. A place where you can find heaven without looking for it.",
        duration: 3000,
    },
    {
        type: "text" as const,
        content:
            "This world welcomed me with snow. Mountains of ice rose like silent sentinels, their peaks swallowing the clouds themselves. And they wanted to swallow me whole too...",
        duration: 3000,
    },
    {
        type: "image" as const,
        image: sceneArrival,
        duration: 5000,
    },
    {
        type: "text" as const,
        content:
            "The air was thin. Sharp. Alive. I descended carefully, keeping my powers steady, passing by unnoticed, unheard.",
        duration: 3000,
    },
    {
        type: "narration" as const,
        content: "Or so I believed.",
        typewriter: true,
        duration: 5000,
    },
    {
        type: "image" as const,
        image: sceneGod,
        duration: 4000,
    },
    {
        type: "text" as const,
        content:
            "The sky tore open. Space itself bent under a will far older than this land. A god descended. She was not born out of worship, but of authority. Her gaze pierced through the clouds, and locked in mine as I saw through the anger in her gaze.",
        duration: 3000,
    },
    {
        type: "narration" as const,
        content: "Tholindis.",
        typewriter: true,
        duration: 4000,
    },
    {
        type: "godText" as const,
        content:
            "Mortals are never pleased by the blessings they have, Outlander your journey ends here. The arrogance of Mankind shall come to an end! ",
        duration: 3000,
    },
    {
        type: "text" as const,
        content:
            "She named me a threat. A foreign variable. A mistake that could unravel this world's fragile reality.",
        duration: 3000,
    },
    {
        type: "narration" as const,
        content:
            "Before I could speak, before I could resist, her hand reached into my very existence.",
        typewriter: true,
        duration: 11000,
    },
    {
        type: "image" as const,
        image: sceneFall,
        duration: 4500,
    },
    {
        type: "narration" as const,
        content:
            "My power was taken away, my right as a descender stripped from me. I fell from the sky like a broken star.",
        typewriter: true,
        duration: 12000,
    },
    {
        type: "text" as const,
        content: "The world spun. The cold rushed in. Darkness followed.",
        duration: 3000,
    },
    {
        type: "image" as const,
        image: sceneMountain,
        duration: 4000,
    },
    {
        type: "narration" as const,
        content:
            "When I awoke, snow blanketed everything. My body ached. My power was silent. I was no longer a traveler… only a stranger.",
        typewriter: true,
        duration: 14000,
    },
    {
        type: "hypoText" as const,
        content:
            "HEY!! It's dangerous to go alone like this, how did you even get here? Hypo never saw someone go by this route in her entire career as a guide!! Who even are you?",
        duration: 3000,
    },
    {
        type: "image" as const,
        image: sceneHypo,
        duration: 4000,
    },
    {
        type: "narration" as const,
        content:
            "That was when I met her. Hypo a mountain guide, who woke me up from my slumber.",
        typewriter: true,
        duration: 14000,
    },
    {
        type: "text" as const,
        content:
            "She spoke of becoming the greatest guide this world would ever know. I said nothing, as none of it made sense to me, but this was the first time I found human life on this barren planet.",
        duration: 5000,
    },
    {
        type: "narration" as const,
        content:
            "She offered to be my guide traversing through this world, and I accepted.",
        typewriter: true,
        duration: 7000,
    },
    {
        type: "narration" as const,
        content:
            "If Tholindis had stolen my power, then I would reclaim it. If this world wished to bind me, then I would learn its laws.",
        typewriter: true,
        duration: 12000,
    },
    {
        type: "text" as const,
        content:
            "For my promise. For the Sea of Dandelions waiting beyond the stars.",
        duration: 3000,
    },
    {
        type: "endcard" as const,
        title: "Chapter I Complete",
        subtitle: "A fall is not the end of a journey.",
        actionText: "Continue to Chapter II",
    },
];

export default function ChapterOnePage() {
    const router = useRouter();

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
        goBack,
        toggleAuto,
    } = useStoryEngine({
        scenes,
        onSceneChange: (index) => {
            // Handle image scenes for chapter 1 style
            if (scenes[index]?.type === "image") {
                // Chapter 1 doesn't use background persistence
            }
        },
    });

    return (
        <StoryLayout
            background={background}
            isTransitioning={isTransitioning}
            autoMode={autoMode}
            canAdvance={canAdvance}
            isChoice={isChoice}
            isEndCard={isEndCard}
            phase={phase}
            onToggleAuto={toggleAuto}
            onBack={goBack}
        >
            {scenes.map((scene, index) => (
                <div
                    key={index}
                    className={`
            absolute inset-0
            flex items-center justify-center text-center
            transition-opacity duration-1000
            ${index === phase ? "opacity-100" : "opacity-0 pointer-events-none"}
          `}
                >
                    <SceneRenderer
                        scene={scene}
                        startTyping={startTyping}
                        onEndCardClick={() => router.push("/story/chapter-2")}
                    />
                </div>
            ))}
        </StoryLayout>
    );
}