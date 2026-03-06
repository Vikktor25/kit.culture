"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import CustomerReviews from "@/components/CustomerReviews";
import TextMarquee from "@/components/TextMarquee";

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* 1. Full-Bleed Hero Section */}
            <section className="relative w-full h-screen">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="absolute inset-0"
                >
                    <Image
                        src="/images/hero.jpg"
                        alt="Pucci-Pitch Hero Interface featuring Messi"
                        fill
                        priority
                        className="object-cover object-[center_top]"
                        sizes="100vw"
                    />
                    {/* Subtle overlay for text readability */}
                    <div className="absolute inset-0 bg-black/20" />
                </motion.div>

                {/* Hero Content */}
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                    >
                        <button className="group relative inline-flex items-center justify-center px-12 py-4 overflow-hidden text-white bg-gray-500/30 transition duration-300 ease-out border border-white hover:border-transparent">
                            {/* Hover Expansion Effect */}
                            <span className="absolute inset-0 w-full h-full transition duration-500 ease-out transform -translate-x-full bg-white group-hover:translate-x-0" />

                            {/* Button Text - Changes to Black on Hover */}
                            <span className="relative text-sm tracking-[0.2em] uppercase font-semibold transition-colors duration-500 group-hover:text-black">
                                NOUTATI
                            </span>
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Scrolling Banner */}
            <div className="mt-12">
                <TextMarquee />
            </div>

            {/* 2. Featured Collections Grid */}
            <section className="pt-12 pb-24 bg-white text-black">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-1">

                        {/* Collection 1 */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="group cursor-pointer flex flex-col"
                        >
                            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                                <Image
                                    src="/images/featured-1.webp"
                                    alt="TRENINGURI & ACCESORII"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                            </div>
                            <div className="flex justify-between items-center mt-4">
                                <h3 className="text-[10px] tracking-widest uppercase text-black/70 group-hover:text-black transition-colors">TRENINGURI & ACCESORII</h3>
                                <span className="text-black/50 group-hover:text-black transition-colors">→</span>
                            </div>
                        </motion.div>

                        {/* Collection 2 */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="group cursor-pointer flex flex-col"
                        >
                            <Link href="/tricouri-world-cup" className="flex flex-col flex-1">
                                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                                    <Image
                                        src="/images/featured-2.webp"
                                        alt="TRICOURI WORLD CUP 2026"
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                    />
                                </div>
                                <div className="flex justify-between items-center mt-4">
                                    <h3 className="text-[10px] tracking-widest uppercase text-black/70 group-hover:text-black transition-colors">TRICOURI WORLD CUP 2026</h3>
                                    <span className="text-black/50 group-hover:text-black transition-colors">→</span>
                                </div>
                            </Link>
                        </motion.div>

                        {/* Collection 3 */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                            className="group cursor-pointer flex flex-col"
                        >
                            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                                <Image
                                    src="/images/tricouri retro.webp"
                                    alt="TRICOURI RETRO"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                            </div>
                            <div className="flex justify-between items-center mt-4">
                                <h3 className="text-[10px] tracking-widest uppercase text-black/70 group-hover:text-black transition-colors">TRICOURI RETRO</h3>
                                <span className="text-black/50 group-hover:text-black transition-colors">→</span>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* 3. Customer Reviews Section */}
            <CustomerReviews />
        </div>
    );
}
