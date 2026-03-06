"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useClickSound } from "@/hooks/useClickSound";
import { ArrowUpRight } from "lucide-react";

// The 3 catalog categories as requested
const CATALOG_ITEMS = [
    {
        id: "trening",
        title: "TRENINGURI",
        image: "/images/poze catalog/catalog-trening.png",
        href: "/trening", // Placeholder for future page
        description: "Descoperă colecția premium de treninguri. Confort tehnic și design stradal.",
    },
    {
        id: "world-cup",
        title: "WORLD CUP 2026",
        image: "/images/poze catalog/catalog-wc mondial.jpg",
        href: "/tricouri-world-cup",
        description: "Pregătește-te de Mondial cu tricourile oficiale ale viitoarelor campioane.",
    },
    {
        id: "club",
        title: "TRICOURI DE CLUB",
        image: "/images/poze catalog/catalog-tricouri de club.jpeg",
        href: "/club", // Placeholder for future page
        description: "Ultimele modele de la cele mai mari echipe de club din Europa.",
    },
    {
        id: "retro",
        title: "TRICOURI RETRO",
        image: "/images/poze catalog/tricouri retro.webp",
        href: "/retro", // Placeholder for future page
        description: "Istoria fotbalului reînviată. Modele clasice de legendă în ediție limitată.",
    },
];

export default function CatalogPage() {
    const playClickSound = useClickSound();
    // Default to the middle item (index 1) being expanded initially
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(1);

    return (
        <div className="w-full h-screen bg-[#0A0A0A] overflow-hidden flex pt-[68px]"> {/* Offset for Navbar */}
            {CATALOG_ITEMS.map((item, index) => {
                const isActive = hoveredIndex === index;

                return (
                    <motion.div
                        key={item.id}
                        onMouseEnter={() => setHoveredIndex(index)}
                        // Using flex-grow for the accordion effect.
                        // Active gets a larger share (e.g. 5) while inactive get less (1).
                        animate={{
                            flexGrow: isActive ? 5 : 1,
                        }}
                        transition={{ type: "tween", ease: [0.25, 1, 0.5, 1], duration: 0.8 }}
                        className="relative h-full flex-shrink-0 cursor-pointer overflow-hidden border-r border-[#111] last:border-r-0 group"
                    >
                        {/* Background Image */}
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover object-top origin-top transition-transform duration-1000 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            priority
                        />

                        {/* Always present dark overlay for contrast */}
                        <div className="absolute inset-0 bg-black/40 transition-opacity duration-700 pointer-events-none"
                            style={{ opacity: isActive ? 0.2 : 0.6 }}
                        />

                        {/* Text Content */}
                        <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                            {/* Vertical Category Title (visible when NOT active/expanded) */}
                            <AnimatePresence>
                                {!isActive && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.4 } }}
                                        exit={{ opacity: 0, transition: { duration: 0.2 } }}
                                        className="absolute left-1/2 bottom-12 -translate-x-1/2 flex items-center"
                                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg) translateX(50%)" }}
                                    >
                                        <h2 className="text-white tracking-[0.3em] uppercase text-sm md:text-xl font-bold whitespace-nowrap">
                                            {item.title}
                                        </h2>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Expanded Content (visible when active/expanded) */}
                            <div className="relative z-10 w-full max-w-lg">
                                <AnimatePresence>
                                    {isActive && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2, ease: "easeOut" } }}
                                            exit={{ opacity: 0, y: 20, transition: { duration: 0.2, ease: "easeIn" } }}
                                            className="flex flex-col"
                                        >
                                            <h2 className="text-white text-3xl md:text-5xl font-serif tracking-tight mb-4 uppercase drop-shadow-md">
                                                {item.title}
                                            </h2>
                                            <p className="text-gray-300 text-sm md:text-base font-light mb-8 max-w-sm drop-shadow-md">
                                                {item.description}
                                            </p>

                                            <div onClick={playClickSound} className="w-fit">
                                                <Link
                                                    href={item.href}
                                                    className="group/btn flex items-center gap-3 bg-white text-black px-6 py-3 font-semibold text-xs tracking-[0.2em] uppercase hover:bg-gray-200 transition-colors"
                                                >
                                                    <span>Explore Category</span>
                                                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                                                </Link>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Bottom Gradient Fade explicitly when active to ensure text is readable */}
                            <div
                                className={`absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-700 pointer-events-none ${isActive ? 'opacity-100' : 'opacity-0'}`}
                            />
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
