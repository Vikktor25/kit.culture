"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useClickSound } from "@/hooks/useClickSound";

const products = [
    {
        id: 1,
        name: "Tricou Algeria World Cup",
        price: "160 RON",
        image: "/images/poze product page/wc algeria.webp"
    },
    {
        id: 2,
        name: "Tricou Argentina World Cup",
        price: "160 RON",
        image: "/images/poze product page/wc argentina.webp"
    },
    {
        id: 3,
        name: "Tricou Belgia World Cup",
        price: "160 RON",
        image: "/images/poze product page/wc belgia.webp"
    },
    {
        id: 4,
        name: "Tricou Colombia World Cup",
        price: "160 RON",
        image: "/images/poze product page/wc colombia.webp"
    },
    {
        id: 5,
        name: "Tricou Germania World Cup",
        price: "160 RON",
        image: "/images/poze product page/wc germany.webp"
    },
    {
        id: 6,
        name: "Tricou Italia World Cup",
        price: "160 RON",
        image: "/images/poze product page/wc italia.webp"
    },
    {
        id: 7,
        name: "Tricou Japonia World Cup",
        price: "160 RON",
        image: "/images/poze product page/wc japan.webp"
    },
    {
        id: 8,
        name: "Tricou Mexic World Cup",
        price: "160 RON",
        image: "/images/poze product page/wc mexico.webp"
    },
    {
        id: 9,
        name: "Tricou Portugalia World Cup",
        price: "160 RON",
        image: "/images/poze product page/wc portugal.webp"
    },
    {
        id: 10,
        name: "Tricou Spania World Cup",
        price: "160 RON",
        image: "/images/poze product page/wc spain.webp"
    }
];

export default function ProductListingPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const { addToCart } = useCart();
    const playClickSound = useClickSound();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="bg-white min-h-screen pt-[120px] pb-24">

            {/* Header / Title Section */}
            <div className="container mx-auto px-2 mb-8">
                <div className="flex flex-col md:flex-row items-baseline justify-between gap-6 border-b border-gray-200 pb-6 relative">
                    <h1 className="text-base md:text-xl font-light tracking-wide text-gray-800 uppercase">TRICOURI WorldCup 2026</h1>

                    {/* Centered Search Bar over Title Area */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 hidden md:block w-full max-w-md">
                        <div className="relative flex items-center w-full">
                            <input
                                type="text"
                                placeholder="Caută produse..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-transparent border-b border-gray-300 py-2 pl-2 pr-8 text-sm focus:outline-none focus:border-black transition-colors"
                            />
                            <Search className="w-4 h-4 text-gray-500 absolute right-2" />
                        </div>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-gray-500 uppercase tracking-widest">
                        <button className="hover:text-black transition-colors flex items-center gap-2">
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
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-transparent border-b border-gray-300 py-2 pl-2 pr-8 text-sm focus:outline-none focus:border-black transition-colors"
                        />
                        <Search className="w-4 h-4 text-gray-500 absolute right-2" />
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-12">
                    {filteredProducts.map((product) => (
                        <div key={product.id} className="group relative flex flex-col">
                            <Link href={`/product/${product.id}`} className="flex flex-col cursor-pointer">
                                <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-[#f8f8f8] flex items-center justify-center p-6">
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
                                    <p className="text-xs text-gray-900">{product.price}</p>
                                </div>
                            </Link>

                            {/* Add to Cart Button */}
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    playClickSound();
                                    addToCart({
                                        id: product.id,
                                        name: product.name,
                                        price: product.price,
                                        image: product.image,
                                        quantity: 1,
                                    });
                                }}
                                className="absolute bottom-16 right-4 sm:right-6 lg:right-4 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm shadow-md rounded-full flex items-center justify-center text-black border border-gray-100 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white"
                                aria-label="Add to cart"
                            >
                                <ShoppingBag className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}
