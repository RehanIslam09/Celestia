import Image from "next/image"
import heroBg from "@/public/img.png"
import Navbar from "@/app/components/Navbar"
import cornerArt from "@/public/cover.png"
import { cinzel, cormorant } from "@/app/fonts";
import Link from "next/link";



export default function HomePage() {
    return (
        <main className="relative min-h-screen overflow-hidden">

            <Navbar />

            {/* Background Image */}
            <Image
                src={heroBg}
                alt="Game background"
                fill
                priority
                className="object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Bottom Center Group: Winter Title + Buttons */}
            <div className="absolute bottom-30 left-1/2 -translate-x-1/2 z-0
                flex flex-col items-center
                opacity-60">

                {/* Winter’s Night Artwork */}
                <Image
                    src={cornerArt}
                    alt="Traveler artwork"
                    width={600}
                    height={600}
                    className="opacity-90 blur-[0.3px]"
                />

                {/* Buttons */}
                <div className="flex gap-6">

                    {/* Primary */}
                    <Link href={"/story/chapter-1"}>
                        <button
                            className={`
                ${cinzel.className}
                px-8 py-3
                text-sm tracking-widest
                rounded-md
                bg-white/90 text-black
                transition-all duration-300
                hover:bg-white
                hover:scale-105
                shadow-[0_0_30px_rgba(255,255,255,0.35)]
                cursor-pointer
            `}
                        >
                            Begin Your Journey
                        </button>
                    </Link>


                    {/* Secondary */}
                    <button
                        className={`
                ${cinzel.className}
                px-8 py-3
                text-sm tracking-widest
                rounded-md
                border border-white/40
                text-white/85
                backdrop-blur-md
                transition-all duration-300
                hover:border-white/70
                hover:bg-white/10
                hover:scale-105
                shadow-[0_0_25px_rgba(150,180,255,0.3)]
                cursor-pointer
            `}
                    >
                        Continue Story
                    </button>

                </div>
            </div>



            {/* Content */}
            <div className="relative z-10 flex min-h-screen flex-col items-center justify-center text-center px-6 opacity-60 bottom-90">

                {/* Title */}
                <h1
                    className={`
            ${cinzel.className}
            text-3xl md:text-4xl

            font-semibold
            tracking-widest
            text-white/90
            drop-shadow-[0_0_30px_rgba(170,200,255,0.45)]
        `}
                >
                    Aetheris: Echoes
                </h1>

                {/* Subtitle */}
                <p
                    className={`
            ${cormorant.className}
            mt-6 max-w-xl
            text-xl md:text-2xl
            italic
            tracking-wide
            text-white/70
            drop-shadow-[0_0_20px_rgba(140,170,255,0.35)]
        `}
                >
                    Some stories are written. Others are survived.
                </p>
            </div>
        </main>
    )
}
