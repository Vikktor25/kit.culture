"use client";

import { useCallback, useRef, useEffect } from "react";

export const useClickSound = () => {
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        audioRef.current = new Audio("/sounds/click-sound.mp3");
    }, []);

    const playSound = useCallback(() => {
        if (!audioRef.current) return;

        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(e => {
            console.warn("Audio playback failed:", e);
        });
    }, []);

    return playSound;
};
