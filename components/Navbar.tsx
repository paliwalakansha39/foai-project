"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const unsubscribe = scrollY.on("change", (latest) => {
            setIsScrolled(latest > 100);
        });

        return () => unsubscribe();
    }, [scrollY]);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? "backdrop-blur-md bg-pagani-black/80 border-b border-pagani-gold/20"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex justify-between items-center">
                {/* Logo */}
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="font-orbitron text-2xl md:text-3xl font-black tracking-wider text-white uppercase"
                >
                    Bugatti
                </motion.div>

                {/* Inquire Button */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 border-2 border-pagani-gold text-pagani-gold font-rajdhani text-sm md:text-base tracking-widest uppercase hover:bg-pagani-gold hover:text-pagani-black transition-all duration-300"
                >
                    Inquire
                </motion.button>
            </div>
        </motion.nav>
    );
}
