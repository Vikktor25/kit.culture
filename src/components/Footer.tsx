"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useClickSound } from "@/hooks/useClickSound";

const Footer = () => {
    const playClickSound = useClickSound();
    return (
        <footer className="bg-brand-dark text-brand-light section-padding">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    {/* Newsletter */}
                    <div className="md:col-span-5">
                        <h3 className="text-xl mb-6 font-serif lowercase italic">stay on the list</h3>
                        <p className="text-sm opacity-60 mb-8 max-w-sm">Join the KIT_CULTURE elite. Be the first to receive updates on new drops and editorial content.</p>
                        <form className="flex border-b border-white/20 pb-2">
                            <input
                                type="email"
                                placeholder="ENTER YOUR EMAIL"
                                className="bg-transparent text-xs tracking-widest outline-none flex-grow placeholder:text-white/30"
                            />
                            <button className="text-xs tracking-widest hover:opacity-50 transition-opacity">JOIN</button>
                        </form>
                    </div>

                    {/* Navigation */}
                    <div className="md:col-span-2 md:col-start-7">
                        <h4 className="text-[10px] tracking-[0.3em] font-bold uppercase mb-8 opacity-40">Client Care</h4>
                        <ul className="space-y-4 text-xs tracking-widest uppercase">
                            <li><Link href="#" className="hover:opacity-50">Shipping</Link></li>
                            <li><Link href="#" className="hover:opacity-50">Returns</Link></li>
                            <li><Link href="#" className="hover:opacity-50">Sizing Guide</Link></li>
                            <li><Link href="#" className="hover:opacity-50">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="text-[10px] tracking-[0.3em] font-bold uppercase mb-8 opacity-40">Archive</h4>
                        <ul className="space-y-4 text-xs tracking-widest uppercase">
                            <li><Link href="#" className="hover:opacity-50">Season 01</Link></li>
                            <li><Link href="#" className="hover:opacity-50">Limited Drops</Link></li>
                            <li><Link href="#" className="hover:opacity-50">Editorial</Link></li>
                            <li>
                                <motion.div whileTap={{ scale: 0.98 }} className="inline-block">
                                    <Link href="/tricouri-world-cup" onClick={playClickSound} className="hover:opacity-50 block">TRICOURI WORLD CUP</Link>
                                </motion.div>
                            </li>
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="text-[10px] tracking-[0.3em] font-bold uppercase mb-8 opacity-40">Follow</h4>
                        <ul className="space-y-4 text-xs tracking-widest uppercase">
                            <li><Link href="#" className="hover:opacity-50">Instagram</Link></li>
                            <li><Link href="#" className="hover:opacity-50">Twitter</Link></li>
                            <li><Link href="#" className="hover:opacity-50">TikTok</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-widest opacity-30 uppercase">
                    <p>© 2026 KIT_CULTURE. All rights reserved.</p>
                    <div className="flex space-x-8 mt-4 md:mt-0">
                        <Link href="#">Privacy Policy</Link>
                        <Link href="#">Terms of Use</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
