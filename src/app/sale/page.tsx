"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useClickSound } from "@/hooks/useClickSound";
import { Filter, Grid3X3, Columns4, Search, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

// The four sale products
const SALE_PRODUCTS = [
    {
        id: 1,
        name: "Tricou Inter Milan Away",
        price: 120,
        oldPrice: 160,
        image: "/images/poze sale/sale-inter.webp",
        badges: ["-25%"],
        lowStockCount: 2,
    },
    {
        id: 2,
        name: "Tricou Manchester City Home",
        price: 130,
        oldPrice: 170,
        image: "/images/poze sale/sale-mci.webp",
        badges: ["-25%"],
        lowStockCount: 2,
    },
    {
        id: 3,
        name: "Tricou PSV Home",
        price: 110,
        oldPrice: 155,
        image: "/images/poze sale/psv-sale.webp",
        badges: ["-25%"],
        lowStockCount: 2,
    },
    {
        id: 4,
        name: "Tricou Juventus Third",
        price: 125,
        oldPrice: 165,
        image: "/images/poze sale/sale-juventus.webp",
        badges: ["-25%"],
        lowStockCount: 2,
    },
];

const LowStockAlert = ({ count }: { count: number }) => {
    return (
        <div className="flex items-center space-x-2 mt-2">
            <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="text-[10px] text-red-500 font-medium uppercase tracking-wider">
                Doar {count} bucăți disponibile!
            </span>
        </div>
    );
};

export default function SalePage() {
    const playClickSound = useClickSound();
    const { addToCart } = useCart();

    return (
        <div className="bg-white min-h-screen pt-[120px] pb-24">

            {/* Header / Title Section */}
            <div className="container mx-auto px-6 mb-12">
                <div className="flex flex-col md:flex-row items-baseline justify-between gap-6 border-b border-gray-200 pb-6 relative">
                    <h1 className="text-base md:text-xl font-light tracking-wide text-gray-800 uppercase">SALE</h1>

                    {/* Centered Search Bar over Title Area */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 hidden md:block w-full max-w-md">
                        <div className="relative flex items-center w-full">
                            <input
                                type="text"
                                placeholder="Caută produse..."
                                className="w-full bg-transparent border-b border-gray-300 py-2 pl-2 pr-8 text-sm focus:outline-none focus:border-black transition-colors"
                            />
                            <Search className="w-4 h-4 text-gray-500 absolute right-2" />
                        </div>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-gray-500 uppercase tracking-widest">
                        <button onClick={playClickSound} className="hover:text-black transition-colors flex items-center gap-2">
                            <span>FILTER</span>
                            <span className="flex gap-[2px]">
                                <span className="w-1 h-3 bg-current"></span>
                                <span className="w-1 h-3 bg-current"></span>
                                <span className="w-1 h-3 bg-current"></span>
                            </span>
                        </button>
                    </div>

                    {/* Mobile Search Bar (visible only on small screens) */}
                    <div className="w-full relative flex items-center md:hidden mt-4">
                        <input
                            type="text"
                            placeholder="Caută produse..."
                            className="w-full bg-transparent border-b border-gray-300 py-2 pl-2 pr-8 text-sm focus:outline-none focus:border-black transition-colors"
                        />
                        <Search className="w-4 h-4 text-gray-500 absolute right-2" />
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12">
                    {SALE_PRODUCTS.map((product, idx) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="group relative flex flex-col cursor-pointer"
                        >
                            <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-[#f8f8f8] flex items-center justify-center p-6">
                                {product.badges.map(badge => (
                                    <div key={badge} className="absolute top-4 left-4 z-20 bg-[#FFB5B5] text-black text-[10px] sm:text-xs px-2 py-1 sm:px-4 sm:py-2 font-medium tracking-wide shadow-sm rounded-sm">
                                        {badge}
                                    </div>
                                ))}

                                {/* Countdown Timer has been removed from floating position */}

                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain transition-transform duration-700 group-hover:scale-105 p-4"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                />
                            </div>

                            <div className="flex flex-col pt-3 border-t border-transparent group-hover:border-gray-100 transition-colors px-2 bg-gray-50/50">
                                <h3 className="text-[10px] sm:text-xs text-gray-600 mb-1 truncate">{product.name}</h3>
                                <div className="flex items-center space-x-2">
                                    <span className="text-xs text-gray-900 font-semibold">{product.price} RON</span>
                                    <span className="text-[10px] text-gray-400 line-through">{product.oldPrice} RON</span>
                                </div>

                                {product.lowStockCount && (
                                    <LowStockAlert count={product.lowStockCount} />
                                )}
                            </div>

                            {/* Add to Cart Button */}
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    playClickSound();
                                    addToCart({
                                        id: `sale-${product.id}`,
                                        name: product.name,
                                        price: product.price,
                                        image: product.image,
                                        quantity: 1,
                                    });
                                }}
                                className="absolute bottom-16 right-4 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm shadow-md rounded-full flex items-center justify-center text-black border border-gray-100 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white"
                                aria-label="Add to cart"
                            >
                                <ShoppingBag className="w-4 h-4" />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>

        </div>
    );
}
