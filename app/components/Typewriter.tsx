"use client";

import { useEffect, useState } from "react";

interface TypewriterProps {
    text: string;
    speed?: number; // ms per character
    className?: string;
}

export default function Typewriter({
                                       text,
                                       speed = 40,
                                       className = "",
                                   }: TypewriterProps) {
    const [displayed, setDisplayed] = useState("");
    const [index, setIndex] = useState(0);

    useEffect(() => {
        setDisplayed("");
        setIndex(0);
    }, [text]);

    useEffect(() => {
        if (index < text.length) {
            const timeout = setTimeout(() => {
                setDisplayed((prev) => prev + text[index]);
                setIndex((prev) => prev + 1);
            }, speed);

            return () => clearTimeout(timeout);
        }
    }, [index, text, speed]);

    return <p className={className}>{displayed}</p>;
}
