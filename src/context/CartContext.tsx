"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type CartItem = {
    id: number | string;
    name: string;
    price: number | string;
    image: string;
    quantity: number;
    size?: string;
};

export type Currency = "RON" | "EUR" | "USD";

export const EXCHANGE_RATES: Record<Currency, number> = {
    RON: 1,
    EUR: 5.0,
    USD: 4.6,
};

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (id: number | string) => void;
    updateQuantity: (id: number | string, delta: number) => void;
    isCartOpen: boolean;
    toggleCart: () => void;
    cartTotal: number;
    cartCount: number;
    currency: Currency;
    setCurrency: (currency: Currency) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [currency, setCurrency] = useState<Currency>("RON");

    // Load from local storage on mount
    useEffect(() => {
        const storedCart = localStorage.getItem("kit_culture_cart");
        if (storedCart) {
            try {
                setCartItems(JSON.parse(storedCart));
            } catch (error) {
                console.error("Failed to parse cart from local storage", error);
            }
        }
        
        const storedCurrency = localStorage.getItem("kit_culture_currency");
        if (storedCurrency) {
            setCurrency(storedCurrency as Currency);
        }
        
        setIsLoaded(true);
    }, []);

    // Save to local storage when cart changes
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("kit_culture_cart", JSON.stringify(cartItems));
            localStorage.setItem("kit_culture_currency", currency);
        }
    }, [cartItems, currency, isLoaded]);

    const addToCart = (item: CartItem) => {
        setCartItems((prev) => {
            const existingItem = prev.find((i) => i.id === item.id);
            if (existingItem) {
                return prev.map((i) =>
                    i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
                );
            }
            return [...prev, item];
        });

        // Open cart overlay when adding an item
        setIsCartOpen(true);
    };

    const removeFromCart = (id: number | string) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    const updateQuantity = (id: number | string, delta: number) => {
        setCartItems((prev) =>
            prev.map((item) => {
                if (item.id === id) {
                    const newQuantity = Math.max(1, item.quantity + delta); // Prevent quantity < 1
                    return { ...item, quantity: newQuantity };
                }
                return item;
            })
        );
    };

    const toggleCart = () => setIsCartOpen((prev) => !prev);

    // Helper to extract numeric value from strings like "160 RON"
    const parsePrice = (priceStr: string | number) => {
        if (typeof priceStr === "number") return priceStr;
        const match = priceStr.match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
    };

    const cartTotalRON = cartItems.reduce(
        (total, item) => total + parsePrice(item.price) * item.quantity,
        0
    );

    const cartTotal = Math.round(cartTotalRON / EXCHANGE_RATES[currency]);

    const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                isCartOpen,
                toggleCart,
                cartTotal,
                cartCount,
                currency,
                setCurrency,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
};
