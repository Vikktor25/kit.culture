"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, ChevronUp, Loader2 } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useClickSound } from "@/hooks/useClickSound";

export default function CartOverlay() {
    const { isCartOpen, toggleCart, cartItems, cartTotal, removeFromCart, updateQuantity, currency, setCurrency } = useCart();
    const playClickSound = useClickSound();
    
    const [isCurrencyDrawerOpen, setIsCurrencyDrawerOpen] = useState(false);
    const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);

    const handleCheckout = async () => {
        try {
            setIsCheckoutLoading(true);
            const response = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ cartItems, currency }),
            });
            const data = await response.json();
            if (data.url) {
                window.location.href = data.url;
            } else {
                alert("Could not start checkout. Please check the server logs or API keys.");
                console.error("No checkout url returned", data);
            }
        } catch (err) {
            alert("Checkout failed. Are your Stripe API keys configured in .env?");
            console.error("Checkout failed:", err);
        } finally {
            setIsCheckoutLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <motion.div
                    key="cart-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => { playClickSound(); toggleCart(); }}
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[70]"
                />
            )}

            {isCartOpen && (
                <motion.div
                    key="cart-drawer"
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-white z-[75] shadow-2xl flex flex-col"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-8 border-b border-gray-100">
                        <h2 className="text-xl font-serif tracking-widest uppercase">Shopping Bag</h2>
                        <button
                            onClick={() => { playClickSound(); toggleCart(); }}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X className="w-5 h-5 text-gray-500" />
                        </button>
                    </div>

                    {/* Cart Items */}
                    <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
                        <AnimatePresence>
                            {cartItems.length === 0 ? (
                                <motion.div
                                    key="empty-cart"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50"
                                >
                                    <p className="tracking-widest uppercase text-sm">Your bag is empty.</p>
                                </motion.div>
                            ) : (
                                cartItems.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="flex gap-6 group"
                                    >
                                        <div className="relative w-24 h-32 bg-[#F8F8F8] overflow-hidden flex-shrink-0">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-contain p-2"
                                            />
                                        </div>

                                        <div className="flex flex-col justify-between flex-1 py-1">
                                            <div>
                                                <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-900 line-clamp-2 leading-relaxed">
                                                    {item.name}
                                                </h3>
                                                <p className="text-xs text-gray-500 mt-1">{item.price}</p>
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                {/* Quantity Control */}
                                                <div className="flex items-center border border-gray-200 rounded-sm overflow-hidden">
                                                    <button
                                                        onClick={() => { playClickSound(); updateQuantity(item.id, -1); }}
                                                        className="px-2 py-1 hover:bg-gray-100 text-gray-500 transition-colors"
                                                    >
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="text-xs px-3 font-medium">{item.quantity}</span>
                                                    <button
                                                        onClick={() => { playClickSound(); updateQuantity(item.id, 1); }}
                                                        className="px-2 py-1 hover:bg-gray-100 text-gray-500 transition-colors"
                                                    >
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>

                                                <button
                                                    onClick={() => { playClickSound(); removeFromCart(item.id); }}
                                                    className="text-xs uppercase tracking-wider text-gray-400 hover:text-red-500 transition-colors pb-1 border-b border-transparent hover:border-red-500"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Footer Checkout */}
                    {cartItems.length > 0 && (
                        <div className="p-8 border-t border-gray-100 bg-[#FAFAFA] mt-auto relative">
                            <div className="flex flex-col gap-4 mb-6">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="uppercase tracking-widest text-gray-500">Currency</span>
                                    <div className="relative">
                                        <button 
                                            onClick={() => { playClickSound(); setIsCurrencyDrawerOpen(!isCurrencyDrawerOpen); }}
                                            className="flex items-center gap-2 font-medium bg-white px-3 py-1.5 border border-gray-200 rounded-sm hover:border-gray-300 transition-colors"
                                        >
                                            {currency}
                                            <ChevronUp className={`w-4 h-4 transition-transform duration-300 ${isCurrencyDrawerOpen ? 'rotate-180' : ''}`} />
                                        </button>
                                        <AnimatePresence>
                                            {isCurrencyDrawerOpen && (
                                                <motion.div 
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                    className="absolute bottom-full right-0 mb-2 w-32 bg-white border border-gray-100 shadow-xl z-50 flex flex-col overflow-hidden rounded-sm"
                                                >
                                                    {(["RON", "EUR", "USD"] as const).map((c) => (
                                                        <button
                                                            key={c}
                                                            onClick={() => { 
                                                                playClickSound(); 
                                                                setCurrency(c); 
                                                                setIsCurrencyDrawerOpen(false); 
                                                            }}
                                                            className={`px-4 py-3 text-sm text-center font-medium transition-colors ${currency === c ? 'bg-black text-white' : 'hover:bg-gray-50'}`}
                                                        >
                                                            {c}
                                                        </button>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="uppercase tracking-widest text-gray-500">Subtotal</span>
                                    <span className="font-semibold text-base">{cartTotal} {currency}</span>
                                </div>
                            </div>
                            <button
                                onClick={() => { playClickSound(); handleCheckout(); }}
                                disabled={isCheckoutLoading}
                                className="w-full bg-black text-white py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gray-800 transition-colors transform hover:-translate-y-1 duration-300 flex items-center justify-center gap-2 disabled:bg-gray-400 disabled:hover:translate-y-0 disabled:cursor-not-allowed"
                            >
                                {isCheckoutLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                                {isCheckoutLoading ? "Processing..." : "Proceed to Checkout"}
                            </button>
                            <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-wider">
                                Shipping & taxes calculated at checkout
                            </p>
                        </div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
