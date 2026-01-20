import { Globe, Share2, Download, X } from "lucide-react"

export default function Navbar() {
    return (
        <nav className="absolute top-0 left-0 w-full z-20">
            <div className="mx-auto flex items-center justify-between px-8 py-6">

                {/* Left Title */}
                <div className="text-white font-serif tracking-wide">
                    <span className="text-lg opacity-90">Celestia</span>
                    <span className="mx-2 opacity-50">:</span>
                    <span className="text-lg font-medium">Frostmoon Awakening</span>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-4">

                    {/* Icon Buttons */}
                    <NavIcon>
                        <Globe size={18} />
                    </NavIcon>

                    <NavIcon>
                        <Share2 size={18} />
                    </NavIcon>

                    <NavIcon>
                        <X size={18} />
                    </NavIcon>

                    <NavIcon>
                        <Download size={18} />
                    </NavIcon>

                    {/* Official Site Button */}
                    <button
                        className="
              ml-2 px-6 py-2 rounded-full
              bg-white text-black text-sm font-medium
              hover:bg-white/90 transition
            "
                    >
                        Official Site
                    </button>
                </div>
            </div>
        </nav>
    )
}

/* Reusable Icon Button */
function NavIcon({ children }: { children: React.ReactNode }) {
    return (
        <button
            className="
        w-10 h-10 rounded-full
        flex items-center justify-center
        bg-white/10 text-white
        backdrop-blur-md
        border border-white/20
        hover:bg-white/20 transition
      "
        >
            {children}
        </button>
    )
}
