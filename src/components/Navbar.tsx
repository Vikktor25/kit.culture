"use client";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { Search, ShoppingBag, Menu, X, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePathname, useRouter } from "next/navigation";
import { useClickSound } from "@/hooks/useClickSound";
import { useCart } from "@/context/CartContext";

// Duplicating ALL_PRODUCTS here for the global search dropdown
const ALL_PRODUCTS = [
    // Sale Products
    { id: "sale-1", name: "Tricou Inter Milan Away", image: "/images/poze sale/sale-inter.webp", category: "Sale" },
    { id: "sale-2", name: "Tricou Manchester City Home", image: "/images/poze sale/sale-mci.webp", category: "Sale" },
    { id: "sale-3", name: "Tricou PSV Home", image: "/images/poze sale/psv-sale.webp", category: "Sale" },
    { id: "sale-4", name: "Tricou Juventus Third", image: "/images/poze sale/sale-juventus.webp", category: "Sale" },
    // World Cup Products
    { id: "wc-1", name: "Tricou Algeria World Cup", image: "/images/poze product page/wc algeria.webp", category: "World Cup" },
    { id: "wc-2", name: "Tricou Argentina World Cup", image: "/images/poze product page/wc argentina.webp", category: "World Cup" },
    { id: "wc-3", name: "Tricou Belgia World Cup", image: "/images/poze product page/wc belgia.webp", category: "World Cup" },
    { id: "wc-4", name: "Tricou Colombia World Cup", image: "/images/poze product page/wc colombia.webp", category: "World Cup" },
    { id: "wc-5", name: "Tricou Germania World Cup", image: "/images/poze product page/wc germany.webp", category: "World Cup" },
    { id: "wc-6", name: "Tricou Italia World Cup", image: "/images/poze product page/wc italia.webp", category: "World Cup" },
    { id: "wc-7", name: "Tricou Japonia World Cup", image: "/images/poze product page/wc japan.webp", category: "World Cup" },
    { id: "wc-8", name: "Tricou Mexic World Cup", image: "/images/poze product page/wc mexico.webp", category: "World Cup" },
    { id: "wc-9", name: "Tricou Portugalia World Cup", image: "/images/poze product page/wc portugal.webp", category: "World Cup" },
    { id: "wc-10", name: "Tricou Spania World Cup", image: "/images/poze product page/wc spain.webp", category: "World Cup" },
    // Club Products
    { id: "11", name: "Tricou Arsenal", image: "/images/poze club/club- arsenal rice.webp", category: "Club" },
    { id: "12", name: "Tricou AS Roma", image: "/images/poze club/club- as roma dybala.webp", category: "Club" },
    { id: "13", name: "Tricou Liverpool", image: "/images/poze club/club- liverpool szobo.webp", category: "Club" },
    { id: "14", name: "Tricou Real Madrid Vini", image: "/images/poze club/club- rma vini.avif", category: "Club" },
    { id: "15", name: "Tricou PSG", image: "/images/poze club/club-psg vitinha.webp", category: "Club" },
    { id: "16", name: "Tricou Real Madrid", image: "/images/poze club/club-rma mbape.avif", category: "Club" }
];

const Navbar = () => {
    const playClickSound = useClickSound();
    const { cartCount, toggleCart } = useCart();
    const pathname = usePathname();
    const router = useRouter();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        playClickSound();
        if (searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
            setIsSearchOpen(false);
            setIsMenuOpen(false);
            setIsProfileMenuOpen(false);
            setSearchQuery("");
        }
    };

    const suggestedProducts = useMemo(() => {
        if (!searchQuery.trim()) return [];
        const q = searchQuery.toLowerCase();
        return ALL_PRODUCTS.filter(p => p.name.toLowerCase().includes(q)).slice(0, 5); // Limit to 5 suggestions
    }, [searchQuery]);

    return (
        <nav className={cn(
            "fixed top-[34px] w-full z-50 transition-all duration-500 nav-blur border-b border-black/5",
            isScrolled ? "py-4" : "py-8"
        )}>
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Left: Logo & Mobile Menu */}
                <div className="flex items-center space-x-4 text-black">
                    <motion.button whileTap={{ scale: 0.9 }} className="lg:hidden" onClick={() => { playClickSound(); setIsMenuOpen(true); }}>
                        <Menu className="w-5 h-5" />
                    </motion.button>
                    <motion.div whileTap={{ scale: 0.98 }}>
                        <Link href="/" onClick={playClickSound}>
                            <h1 className="text-2xl md:text-3xl font-serif tracking-tighter text-black">KIT_CULTURE</h1>
                        </Link>
                    </motion.div>
                </div>

                {/* Center: Desktop Nav */}
                <div className="hidden lg:flex space-x-12 absolute left-1/2 -translate-x-1/2">
                    <motion.div whileTap={{ scale: 0.98 }}>
                        <Link href="/noutati" onClick={playClickSound} className={cn("text-xs tracking-[0.2em] font-medium uppercase hover:opacity-50 transition-colors block", pathname === "/noutati" ? "text-gray-400" : "text-black")}>NOUTATI</Link>
                    </motion.div>
                    <motion.div whileTap={{ scale: 0.98 }}>
                        <Link href="/sale" onClick={playClickSound} className={cn("text-xs tracking-[0.2em] font-medium uppercase hover:opacity-50 transition-colors block", pathname === "/sale" ? "text-gray-400" : "text-black")}>SALE</Link>
                    </motion.div>
                    <motion.div whileTap={{ scale: 0.98 }}>
                        <Link href="/catalog" onClick={playClickSound} className={cn("text-xs tracking-[0.2em] font-medium uppercase hover:opacity-50 transition-colors block", pathname === "/catalog" ? "text-gray-400" : "text-black")}>CATALOG</Link>
                    </motion.div>
                </div>

                {/* Right: Icons */}
                <div className="flex items-center space-x-6 text-black">
                    <motion.button whileTap={{ scale: 0.9 }} onClick={() => { playClickSound(); setIsSearchOpen(true); }} className="hover:opacity-50 transition-opacity">
                        <Search className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => { playClickSound(); toggleCart(); }}
                        className="hover:opacity-50 transition-opacity relative"
                    >
                        <ShoppingBag className="w-5 h-5" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-brand-accent text-[8px] w-3 h-3 flex items-center justify-center text-white font-bold rounded-full">
                                {cartCount}
                            </span>
                        )}
                    </motion.button>
                    <div className="relative">
                        <motion.button 
                            whileTap={{ scale: 0.9 }} 
                            onClick={() => { playClickSound(); setIsProfileMenuOpen(!isProfileMenuOpen); }} 
                            className="hover:opacity-50 transition-opacity block"
                        >
                            <User className="w-5 h-5" />
                        </motion.button>
                        
                        <AnimatePresence>
                            {isProfileMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute right-0 top-full mt-4 w-48 bg-white shadow-xl border border-gray-100 rounded-lg overflow-hidden z-[70] flex flex-col py-1"
                                >
                                    <Link href="/login" onClick={() => { playClickSound(); setIsProfileMenuOpen(false); }} className="px-4 py-3 text-sm text-brand-dark hover:bg-gray-50 font-medium transition-colors border-b border-gray-50 flex items-center justify-between">
                                        Login
                                    </Link>
                                    <Link href="/register" onClick={() => { playClickSound(); setIsProfileMenuOpen(false); }} className="px-4 py-3 text-sm text-brand-dark hover:bg-gray-50 font-medium transition-colors border-b border-gray-50 flex items-center justify-between">
                                        Register
                                    </Link>
                                    <Link href="/profile" onClick={() => { playClickSound(); setIsProfileMenuOpen(false); }} className="px-4 py-3 text-sm text-gray-500 hover:text-black hover:bg-gray-50 transition-colors flex items-center justify-between">
                                        My Profile
                                    </Link>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Desktop Search Overlay */}
            <AnimatePresence>
                {isSearchOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute inset-0 bg-white/95 backdrop-blur-md z-[60] flex flex-col items-center justify-center px-6 min-h-[140px]"
                    >
                        <div className="w-full max-w-2xl relative">
                            <form
                                className="w-full flex items-center gap-4 border-b-2 border-black pb-2"
                                onSubmit={handleSearchSubmit}
                            >
                                <Search className="w-6 h-6 text-black" />
                                <input
                                    type="text"
                                    placeholder="Caută produse..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full text-base md:text-lg bg-transparent border-none focus:outline-none focus:ring-0 placeholder:text-gray-400 text-black font-medium tracking-wide"
                                    autoFocus
                                />
                                <button type="button" onClick={() => { playClickSound(); setIsSearchOpen(false); setSearchQuery(""); }} className="hover:opacity-50 transition-opacity">
                                    <X className="w-6 h-6 text-black" />
                                </button>
                            </form>

                            {/* Desktop search suggestions dropout */}
                            {suggestedProducts.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="absolute top-full left-0 w-full bg-white shadow-xl mt-4 border border-gray-100 rounded-sm overflow-hidden z-[70]"
                                >
                                    {suggestedProducts.map(product => (
                                        <Link
                                            key={product.id}
                                            href={`/product/${product.id}`}
                                            onClick={() => { playClickSound(); setIsSearchOpen(false); setSearchQuery(""); }}
                                            className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
                                        >
                                            <div className="w-10 h-10 relative bg-[#f8f8f8] rounded-sm overflow-hidden flex-shrink-0">
                                                <img src={product.image} alt={product.name} className="object-contain w-full h-full p-1" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-medium text-black">{product.name}</span>
                                                <span className="text-[10px] text-gray-400 uppercase tracking-wider">{product.category}</span>
                                            </div>
                                        </Link>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={handleSearchSubmit}
                                        className="w-full p-3 text-xs text-center text-gray-500 hover:text-black transition-colors font-medium bg-gray-50"
                                    >
                                        Vezi toate rezultatele ({suggestedProducts.length})
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 bg-white z-[60] flex flex-col p-8 md:p-10 overflow-y-auto"
                    >
                        <div className="flex justify-between items-center mb-10">
                            <h1 className="text-2xl font-serif">KIT_CULTURE</h1>
                            <motion.button whileTap={{ scale: 0.9 }} onClick={() => { playClickSound(); setIsMenuOpen(false); }}>
                                <X className="w-6 h-6" />
                            </motion.button>
                        </div>

                        {/* Mobile Search Input */}
                        <div className="w-full mb-12 relative">
                            <form
                                className="w-full flex items-center border-b border-black/20 pb-2"
                                onSubmit={handleSearchSubmit}
                            >
                                <Search className="w-4 h-4 text-gray-500 mr-3" />
                                <input
                                    type="text"
                                    placeholder="Caută produse..."
                                    className="w-full bg-transparent focus:outline-none text-base font-medium placeholder:text-gray-400"
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                />
                            </form>

                            {/* Mobile search suggestions dropout */}
                            {suggestedProducts.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="absolute top-[100%] left-0 w-full bg-white shadow-lg mt-2 border border-gray-100 rounded-sm overflow-hidden z-[70] max-h-[40vh] overflow-y-auto"
                                >
                                    {suggestedProducts.map(product => (
                                        <Link
                                            key={product.id}
                                            href={`/product/${product.id}`}
                                            onClick={() => { playClickSound(); setIsMenuOpen(false); setSearchQuery(""); }}
                                            className="flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
                                        >
                                            <div className="w-8 h-8 relative bg-[#f8f8f8] rounded-sm overflow-hidden flex-shrink-0">
                                                <img src={product.image} alt={product.name} className="object-contain w-full h-full p-1" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-xs font-medium text-black line-clamp-1">{product.name}</span>
                                                <span className="text-[9px] text-gray-400 uppercase tracking-wider">{product.category}</span>
                                            </div>
                                        </Link>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={handleSearchSubmit}
                                        className="w-full p-3 text-xs text-center text-gray-500 hover:text-black transition-colors font-medium bg-gray-50"
                                    >
                                        Vezi toate rezultatele ({suggestedProducts.length})
                                    </button>
                                </motion.div>
                            )}
                        </div>

                        <div className="flex flex-col space-y-8 text-left uppercase">
                            <motion.div whileTap={{ scale: 0.98 }}>
                                <Link onClick={() => { playClickSound(); setIsMenuOpen(false); }} href="/noutati" className={cn("text-2xl tracking-widest font-serif block", pathname === "/noutati" ? "text-gray-400" : "text-black")}>NOUTATI</Link>
                            </motion.div>
                            <motion.div whileTap={{ scale: 0.98 }}>
                                <Link onClick={() => { playClickSound(); setIsMenuOpen(false); }} href="/sale" className={cn("text-2xl tracking-widest font-serif block", pathname === "/sale" ? "text-gray-400" : "text-black")}>SALE</Link>
                            </motion.div>
                            <motion.div whileTap={{ scale: 0.98 }}>
                                <Link onClick={() => { playClickSound(); setIsMenuOpen(false); }} href="/catalog" className={cn("text-2xl tracking-widest font-serif block", pathname === "/catalog" ? "text-gray-400" : "text-black")}>CATALOG</Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
