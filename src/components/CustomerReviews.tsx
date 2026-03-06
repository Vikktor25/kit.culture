"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useClickSound } from "@/hooks/useClickSound";

const REVIEWS = [
    {
        id: 1,
        name: "Andrei D.",
        text: "Calitatea materialului este incredibilă. Exact ca în pozele de prezentare, detalii premium pe care nu le găsești oriunde.",
        product: "Tricou Real Madrid Home",
    },
    {
        id: 2,
        name: "Mihai V.",
        text: "Fit-ul este perfect. Am comandat mărimea L și se așează exact cum trebuie pe corp. Livrarea a ajuns a doua zi.",
        product: "Trening Manchester City",
    },
    {
        id: 3,
        name: "Alexandru C.",
        text: "Cel mai bun site din România pentru tricouri de colecție. Cutia și felul în care a fost împachetat denotă mult lux.",
        product: "Tricou Inter Milan Away",
    },
    {
        id: 4,
        name: "George T.",
        text: "Tricoul Retro de la Juventus a fost o achiziție senzațională. Materialul respiră foarte bine și cusăturile sunt impecabile.",
        product: "Tricou Retro Juventus 1997",
    },
    {
        id: 5,
        name: "Radu S.",
        text: "Am apreciat enorm viteza de procesare a comenzii și calitatea ireproșabilă. Seriozitate maximă, 10/10.",
        product: "Trening FC Barcelona",
    },
];

const extendedReviews = [...REVIEWS, ...REVIEWS, ...REVIEWS];
const TOTAL_ITEMS = extendedReviews.length;

export default function CustomerReviews() {
    const playClickSound = useClickSound();
    const [itemsPerPage, setItemsPerPage] = useState(3);
    const [currentIndex, setCurrentIndex] = useState(REVIEWS.length);
    const [isAnimating, setIsAnimating] = useState(false);
    const controls = useAnimation();

    // Initial width check
    useEffect(() => {
        const updateItemsPerPage = () => {
            if (window.innerWidth < 768) {
                setItemsPerPage(1);
            } else if (window.innerWidth < 1024) {
                setItemsPerPage(2);
            } else {
                setItemsPerPage(3);
            }
        };

        updateItemsPerPage();
        window.addEventListener("resize", updateItemsPerPage);
        return () => window.removeEventListener("resize", updateItemsPerPage);
    }, []);

    const handleNext = async () => {
        /* Prevents spam clicking causing animation bugs */
        if (isAnimating) return;
        setIsAnimating(true);
        playClickSound();

        const N = REVIEWS.length;
        const nextIndex = currentIndex + 1;

        await controls.start({
            x: `-${nextIndex * (100 / TOTAL_ITEMS)}%`,
            transition: { type: "tween", ease: [0.25, 1, 0.5, 1], duration: 0.6 }
        });

        if (nextIndex >= N * 2) {
            controls.set({ x: `-${N * (100 / TOTAL_ITEMS)}%` });
            setCurrentIndex(N);
        } else {
            setCurrentIndex(nextIndex);
        }

        setIsAnimating(false);
    };

    const handlePrev = async () => {
        if (isAnimating) return;
        setIsAnimating(true);
        playClickSound();

        const N = REVIEWS.length;
        const prevIndex = currentIndex - 1;

        await controls.start({
            x: `-${prevIndex * (100 / TOTAL_ITEMS)}%`,
            transition: { type: "tween", ease: [0.25, 1, 0.5, 1], duration: 0.6 }
        });

        if (prevIndex <= 0) {
            controls.set({ x: `-${N * (100 / TOTAL_ITEMS)}%` });
            setCurrentIndex(N);
        } else {
            setCurrentIndex(prevIndex);
        }

        setIsAnimating(false);
    };

    // Auto-scroll loop
    const handleNextRef = useRef(handleNext);
    useEffect(() => {
        handleNextRef.current = handleNext;
    }, [handleNext]);

    useEffect(() => {
        const timer = setInterval(() => {
            handleNextRef.current();
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    // Also update position instantly when resizing itemsPerPage so it stays anchored correctly
    // Actually the percentage is relative to `TOTAL_ITEMS` and tracks width percentage, which is independent of inner itemsPerPage mapping sizes!
    // But setting it ensures framer doesn't lose track.
    useEffect(() => {
        controls.set({ x: `-${currentIndex * (100 / TOTAL_ITEMS)}%` });
    }, [itemsPerPage, currentIndex, controls]);

    return (
        <section className="bg-[#FCFCFC] py-20 border-t border-gray-100 overflow-hidden w-full">
            <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-[1400px]">

                {/* Header */}
                <div className="flex flex-col mb-12">
                    <h2 className="text-3xl md:text-3xl lg:text-4xl text-black font-serif tracking-normal mb-4">
                        Parerea clientilor despre noi
                    </h2>
                    <div className="flex flex-col md:flex-row md:items-center gap-3">
                        <div className="flex gap-[2px]">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <div key={star} className="bg-[#111] p-1 rounded-[1px] flex items-center justify-center h-[26px] w-[26px]">
                                    <Star className="w-4 h-4 text-white fill-white" />
                                </div>
                            ))}
                        </div>
                        <span className="text-[13px] text-gray-500 font-medium tracking-wide">
                            din 43 recenzii
                        </span>
                    </div>
                </div>

                {/* Carousel */}
                <div className="relative group">
                    {/* Left Arrow */}
                    <button
                        onClick={handlePrev}
                        className={`absolute -left-6 md:-left-16 top-1/2 -translate-y-1/2 z-10 p-2 transition-colors duration-300 text-gray-500 hover:text-black hidden md:block`}
                        aria-label="Previous Review"
                    >
                        <ArrowLeft className="w-8 h-8 lg:w-10 lg:h-10" strokeWidth={1.5} />
                    </button>

                    {/* Viewport */}
                    <div className="overflow-hidden -mx-3 px-3">
                        <motion.div
                            className="flex"
                            initial={{ x: `-${(REVIEWS.length * 100) / TOTAL_ITEMS}%` }}
                            animate={controls}
                            style={{ width: `${(TOTAL_ITEMS / itemsPerPage) * 100}%` }}
                        >
                            {extendedReviews.map((review, i) => (
                                <div key={`${review.id}-${i}`} className="px-3" style={{ width: `${100 / TOTAL_ITEMS}%` }}>
                                    <div className="bg-white p-6 md:p-8 h-full flex flex-col justify-between shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)] border border-gray-100/60 rounded-sm">

                                        <div>
                                            <div className="flex gap-[2px] mb-6">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <div key={star} className="bg-[#111] p-1 rounded-[1px] flex items-center justify-center h-[20px] w-[20px]">
                                                        <Star className="w-3 h-3 text-white fill-white" />
                                                    </div>
                                                ))}
                                            </div>

                                            <p className="text-[13px] md:text-sm text-gray-700 leading-relaxed mb-10 font-medium">
                                                "{review.text}"
                                            </p>
                                        </div>

                                        <div className="mt-auto">
                                            <p className="text-sm font-semibold text-black tracking-wide mb-1">
                                                {review.name}
                                            </p>
                                            <p className="text-xs text-black/60 font-medium leading-loose border-b border-black/10 hover:border-black hover:text-black w-fit cursor-pointer transition-colors duration-300">
                                                {review.product}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right Arrow */}
                    <button
                        onClick={handleNext}
                        className={`absolute -right-6 md:-right-16 top-1/2 -translate-y-1/2 z-10 p-2 transition-colors duration-300 text-gray-500 hover:text-black hidden md:block`}
                        aria-label="Next Review"
                    >
                        <ArrowRight className="w-8 h-8 lg:w-10 lg:h-10" strokeWidth={1.5} />
                    </button>

                </div>
            </div>
        </section>
    );
}

