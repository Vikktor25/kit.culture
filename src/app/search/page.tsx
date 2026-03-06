"use client";

import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useClickSound } from "@/hooks/useClickSound";
import { Suspense, useMemo } from "react";
import { motion } from "framer-motion";

const ALL_PRODUCTS = [
    // Sale Products
    {
        id: "sale-1",
        name: "Tricou Inter Milan Away",
        price: 120,
        oldPrice: 160,
        image: "/images/poze sale/sale-inter.webp",
        badges: ["-25%"],
        lowStockCount: 2,
    },
    {
        id: "sale-2",
        name: "Tricou Manchester City Home",
        price: 130,
        oldPrice: 170,
        image: "/images/poze sale/sale-mci.webp",
        badges: ["-25%"],
        lowStockCount: 2,
    },
    {
        id: "sale-3",
        name: "Tricou PSV Home",
        price: 110,
        oldPrice: 155,
        image: "/images/poze sale/psv-sale.webp",
        badges: ["-25%"],
        lowStockCount: 2,
    },
    {
        id: "sale-4",
        name: "Tricou Juventus Third",
        price: 125,
        oldPrice: 165,
        image: "/images/poze sale/sale-juventus.webp",
        badges: ["-25%"],
        lowStockCount: 2,
    },
    // World Cup Products
    { id: "wc-1", name: "Tricou Algeria World Cup", price: 160, image: "/images/poze product page/wc algeria.webp" },
    { id: "wc-2", name: "Tricou Argentina World Cup", price: 160, image: "/images/poze product page/wc argentina.webp" },
    { id: "wc-3", name: "Tricou Belgia World Cup", price: 160, image: "/images/poze product page/wc belgia.webp" },
    { id: "wc-4", name: "Tricou Colombia World Cup", price: 160, image: "/images/poze product page/wc colombia.webp" },
    { id: "wc-5", name: "Tricou Germania World Cup", price: 160, image: "/images/poze product page/wc germany.webp" },
    { id: "wc-6", name: "Tricou Italia World Cup", price: 160, image: "/images/poze product page/wc italia.webp" },
    { id: "wc-7", name: "Tricou Japonia World Cup", price: 160, image: "/images/poze product page/wc japan.webp" },
    { id: "wc-8", name: "Tricou Mexic World Cup", price: 160, image: "/images/poze product page/wc mexico.webp" },
    { id: "wc-9", name: "Tricou Portugalia World Cup", price: 160, image: "/images/poze product page/wc portugal.webp" },
    { id: "wc-10", name: "Tricou Spania World Cup", price: 160, image: "/images/poze product page/wc spain.webp" },
    // Club Products
    { id: "11", name: "Tricou Arsenal", price: 160, image: "/images/poze club/club- arsenal rice.webp" },
    { id: "12", name: "Tricou AS Roma", price: 160, image: "/images/poze club/club- as roma dybala.webp" },
    { id: "13", name: "Tricou Liverpool", price: 160, image: "/images/poze club/club- liverpool szobo.webp" },
    { id: "14", name: "Tricou Real Madrid Vini", price: 160, image: "/images/poze club/club- rma vini.avif" },
    { id: "15", name: "Tricou PSG", price: 160, image: "/images/poze club/club-psg vitinha.webp" },
    { id: "16", name: "Tricou Real Madrid", price: 160, image: "/images/poze club/club-rma mbape.avif" }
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

function SearchResults() {
    const searchParams = useSearchParams();
    const query = searchParams.get("q") || "";
    const { addToCart } = useCart();
    const playClickSound = useClickSound();

    const results = useMemo(() => {
        if (!query) return ALL_PRODUCTS;
        const q = query.toLowerCase();
        return ALL_PRODUCTS.filter(p => p.name.toLowerCase().includes(q));
    }, [query]);

    return (
        <div className="bg-white min-h-screen pt-[120px] pb-24">
            <div className="container mx-auto px-6 mb-12">
                <div className="flex flex-col md:flex-row items-baseline justify-between gap-6 border-b border-gray-200 pb-6 relative">
                    <h1 className="text-base md:text-xl font-light tracking-wide text-gray-800 uppercase">
                        Rezultate pentru: "{query}"
                    </h1>
                    <div className="text-sm font-medium text-gray-400">
                        {results.length} Produse găsite
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6">
                {results.length === 0 ? (
                    <div className="text-center py-20 text-gray-500 text-lg">
                        Nu am găsit produse care să se potrivească căutării tale.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12">
                        {results.map((product, idx) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05, duration: 0.5 }}
                                className="group relative flex flex-col cursor-pointer"
                            >
                                <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-[#f8f8f8] flex items-center justify-center p-6">
                                    {product.badges && product.badges.map((badge: string) => (
                                        <div key={badge} className="absolute top-4 left-4 z-20 bg-[#FFB5B5] text-black text-[10px] sm:text-xs px-2 py-1 sm:px-4 sm:py-2 font-medium tracking-wide shadow-sm rounded-sm">
                                            {badge}
                                        </div>
                                    ))}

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
                                        {product.oldPrice && (
                                            <span className="text-[10px] text-gray-400 line-through">{product.oldPrice} RON</span>
                                        )}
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
                                            id: product.id,
                                            name: product.name,
                                            price: product.price as any,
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
                )}
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <SearchResults />
        </Suspense>
    );
}
