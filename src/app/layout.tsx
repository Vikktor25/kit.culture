import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import NavigationLoaderWrapper from "@/components/NavigationLoaderWrapper";

import { CartProvider } from "@/context/CartContext";
import CartOverlay from "@/components/CartOverlay";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
    title: "KIT_CULTURE | Luxury Football Jerseys",
    description: "High-fashion meets technical sports performance.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${playfair.variable} font-sans`}>
                <NavigationLoaderWrapper>
                    <CartProvider>
                        <AnnouncementBar />
                        <Navbar />
                        <CartOverlay />
                        <main>{children}</main>
                        <Footer />
                    </CartProvider>
                </NavigationLoaderWrapper>
            </body>
        </html>
    );
}
