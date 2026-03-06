"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const MARQUEE_TEXTS = [
    "PICK YOUR FOOTBALL STYLE.",
    "THE BEAUTIFUL GAME LIVES HERE.",
    "WEAR THE HISTORY.",
    "AUTHENTIC FOOTBALL CULTURE."
];

export default function TextMarquee() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % MARQUEE_TEXTS.length);
        }, 3000); // Change text every 3 seconds
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="w-full bg-white py-4 overflow-hidden flex items-center justify-center group cursor-default relative">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                    transition={{
                        duration: 0.8,
                        ease: "easeOut"
                    }}
                    className="flex justify-center w-full absolute"
                >
                    <span className="text-black text-xl md:text-2xl font-serif tracking-tighter uppercase text-center w-full px-4">
                        {MARQUEE_TEXTS[currentIndex]}
                    </span>
                </motion.div>
            </AnimatePresence>
            {/* Maintain height for absolute positioning */}
            <div className="opacity-0 pointer-events-none">
                <span className="text-xl md:text-2xl font-serif tracking-tighter uppercase px-4 inline-block">
                    {/* Use longest text to ensure consistent height */}
                    AUTHENTIC FOOTBALL CULTURE
                </span>
            </div>
        </div>
    );
}
