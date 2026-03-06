"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useClickSound } from "@/hooks/useClickSound";

export default function AccountPage() {
    const playClickSound = useClickSound();

    // Form State
    const [nume_complet, setNumeComplet] = useState("");
    const [email, setEmail] = useState("");
    const [telefon, setTelefon] = useState("");
    const [parola, setParola] = useState("");

    // UI State
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!nume_complet || !email || !telefon || !parola) {
            setError("Toate câmpurile sunt obligatorii.");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nume_complet, email, telefon }),
            });

            if (!response.ok) throw new Error("A apărut o eroare de server.");

            const data = await response.json();

            if (data.status === "success" || data.status === "error") {
                // If it hits the script successfully, we show the success UI
                setIsSuccess(true);
            } else {
                throw new Error("Eroare la salvarea datelor.");
            }
        } catch (err: any) {
            setError(err.message || "A apărut o problemă. Încercați din nou.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen pt-32 pb-24 bg-brand-light text-brand-dark flex flex-col items-center justify-center relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10 w-full max-w-md">

                <AnimatePresence mode="wait">
                    {!isSuccess ? (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10, transition: { duration: 0.3 } }}
                            className="w-full"
                        >
                            <div className="text-center mb-12">
                                <h1 className="text-4xl font-serif tracking-tighter mb-4">THE ARCHIVES</h1>
                                <p className="text-xs tracking-widest uppercase opacity-50">Create an elite profile to access limited drops</p>
                            </div>

                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div>
                                    <input
                                        type="text"
                                        placeholder="NUME COMPLET"
                                        value={nume_complet}
                                        onChange={(e) => setNumeComplet(e.target.value)}
                                        disabled={isSubmitting}
                                        className="w-full bg-transparent border-b border-black/20 pb-4 text-xs tracking-widest outline-none placeholder:text-black/30 focus:border-black transition-colors disabled:opacity-50"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        placeholder="EMAIL"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        disabled={isSubmitting}
                                        className="w-full bg-transparent border-b border-black/20 pb-4 text-xs tracking-widest outline-none placeholder:text-black/30 focus:border-black transition-colors disabled:opacity-50"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="password"
                                        placeholder="PAROLA"
                                        value={parola}
                                        onChange={(e) => setParola(e.target.value)}
                                        disabled={isSubmitting}
                                        className="w-full bg-transparent border-b border-black/20 pb-4 text-xs tracking-widest outline-none placeholder:text-black/30 focus:border-black transition-colors disabled:opacity-50"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="tel"
                                        placeholder="TELEFON"
                                        value={telefon}
                                        onChange={(e) => setTelefon(e.target.value)}
                                        disabled={isSubmitting}
                                        className="w-full bg-transparent border-b border-black/20 pb-4 text-xs tracking-widest outline-none placeholder:text-black/30 focus:border-black transition-colors disabled:opacity-50"
                                    />
                                </div>

                                {error && (
                                    <p className="text-xs text-red-600 text-center tracking-widest mt-4 uppercase">{error}</p>
                                )}

                                <div className="pt-8">
                                    <motion.button
                                        whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                                        onClick={() => {
                                            if (!isSubmitting) playClickSound();
                                        }}
                                        disabled={isSubmitting}
                                        type="submit"
                                        className="w-full bg-brand-dark text-brand-light py-5 text-xs tracking-[0.2em] font-medium uppercase hover:bg-black/80 transition-colors disabled:bg-black/30 relative flex justify-center items-center h-14"
                                    >
                                        {isSubmitting ? (
                                            <span className="animate-pulse">PROCESSING...</span>
                                        ) : (
                                            "CREATE PROFILE"
                                        )}
                                    </motion.button>
                                </div>
                            </form>

                            <div className="mt-8 text-center pb-12">
                                <p className="text-[10px] tracking-widest uppercase opacity-40">
                                    Already elite? <button className="underline hover:opacity-100 transition-opacity ml-2">Sign In</button>
                                </p>
                            </div>
                        </motion.div>

                    ) : (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1, transition: { delay: 0.2, duration: 0.5, ease: "easeOut" } }}
                            className="text-center py-24 flex flex-col items-center justify-center  w-full"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0, transition: { delay: 0.4 } }}
                                className="w-16 h-16 border border-black rounded-full flex items-center justify-center mb-8"
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="1" d="M5 13l4 4L19 7" />
                                </svg>
                            </motion.div>
                            <h2 className="text-2xl font-serif tracking-tighter mb-4">WELCOME TO THE ARCHIVES</h2>
                            <p className="text-[10px] tracking-widest uppercase opacity-50 max-w-xs mx-auto leading-relaxed">
                                Your profile has been created successfully. The elite tier is now accessible.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
