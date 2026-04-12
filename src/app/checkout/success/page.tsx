"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function CheckoutSuccessPage() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Clear local storage cart
        localStorage.removeItem("kit_culture_cart");
        // Force reload a 0-item cart could be handled by Context automatically if it refreshed, 
        // but just a page refresh effectively clears it. 
    }, []);

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-[#F8F8F8] flex flex-col">
            <Navbar />
            <div className="flex-1 flex items-center justify-center p-8">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="max-w-md w-full bg-white p-12 text-center shadow-2xl rounded-sm"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
                        className="w-20 h-20 mx-auto bg-black rounded-full flex items-center justify-center mb-8"
                    >
                        <CheckCircle2 className="w-10 h-10 text-white" />
                    </motion.div>
                    
                    <h1 className="text-3xl font-serif tracking-widest uppercase mb-4">Payment Successful</h1>
                    <p className="text-gray-500 mb-8 leading-relaxed">
                        Thank you for your purchase. Your premium jersey order has been received and is being processed. 
                        We will send a confirmation email with order details shortly.
                    </p>

                    <Link 
                        href="/"
                        className="inline-block w-full bg-black text-white px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-gray-800 transition-colors"
                    >
                        Return Home
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
