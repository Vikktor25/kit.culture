"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function GateSplitLoader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Initial State: The image sits on screen perfectly whole for an initial delay of 0.8 seconds.
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 800);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="gate-loader-wrapper"
                    className="fixed inset-0 z-[9999] pointer-events-none flex"
                >
                    {/* Left Panel */}
                    <motion.div
                        exit={{ x: "-100%" }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="w-1/2 h-full bg-white relative overflow-hidden pointer-events-auto"
                    >
                        {/* Inner whole-screen wrapper for the Left half */}
                        <div className="absolute top-0 left-0 w-[100vw] h-screen flex items-center justify-center">
                            <div className="relative w-[80vw] max-w-[800px] h-[50vh]">
                                <Image
                                    src="/images/Kit_culture.png"
                                    alt="Kit Culture Loading"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Panel */}
                    <motion.div
                        exit={{ x: "100%" }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="w-1/2 h-full bg-white relative overflow-hidden pointer-events-auto"
                    >
                        {/* Inner whole-screen wrapper translating -50% on X-axis for the Right half */}
                        <div className="absolute top-0 left-0 w-[100vw] h-screen -translate-x-1/2 flex items-center justify-center">
                            <div className="relative w-[80vw] max-w-[800px] h-[50vh]">
                                <Image
                                    src="/images/Kit_culture.png"
                                    alt="Kit Culture Loading"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
