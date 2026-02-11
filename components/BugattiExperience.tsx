"use client";

import { MotionValue, useTransform, motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface BugattiExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function BugattiExperience({ scrollYProgress }: BugattiExperienceProps) {
    const [currentPhase, setCurrentPhase] = useState<"hero" | "design" | "engine">("hero");

    // Update phase based on scroll progress
    useEffect(() => {
        const unsubscribe = scrollYProgress.on("change", (latest) => {
            if (latest < 0.33) {
                setCurrentPhase("hero");
            } else if (latest < 0.66) {
                setCurrentPhase("design");
            } else {
                setCurrentPhase("engine");
            }
        });

        return () => unsubscribe();
    }, [scrollYProgress]);

    const fadeVariants = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
    };

    return (
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
            <div className="relative w-full h-full flex items-center justify-center px-6 md:px-12 lg:px-24">
                <AnimatePresence mode="wait">
                    {/* HERO PHASE (0% - 33%) */}
                    {currentPhase === "hero" && (
                        <motion.div
                            key="hero"
                            variants={fadeVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.6, ease: "easeInOut" }}
                            className="text-center"
                        >
                            <h1 className="font-orbitron text-6xl md:text-8xl lg:text-9xl font-black tracking-wider mb-6 text-white uppercase">
                                Bugatti
                            </h1>
                            <div className="border-t border-b border-pagani-gold py-4 mb-8">
                                <p className="font-rajdhani text-2xl md:text-4xl font-light tracking-widest text-pagani-gold">
                                    $3.5M
                                </p>
                            </div>
                            <button className="pointer-events-auto px-8 py-3 border-2 border-bright-gold text-bright-gold font-rajdhani text-lg tracking-widest uppercase hover:bg-bright-gold hover:text-pagani-black transition-all duration-300">
                                Inquire Now
                            </button>
                        </motion.div>
                    )}

                    {/* DESIGN PHASE (33% - 66%) */}
                    {currentPhase === "design" && (
                        <motion.div
                            key="design"
                            variants={fadeVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.6, ease: "easeInOut" }}
                            className="max-w-3xl"
                        >
                            <h2 className="font-orbitron text-5xl md:text-7xl font-bold tracking-wider mb-6 text-pagani-gold uppercase border-l-4 border-pagani-gold pl-6">
                                Design
                            </h2>
                            <p className="font-rajdhani text-xl md:text-2xl font-light leading-relaxed text-white/90 pl-6">
                                Every curve sculpted by the wind. Carbon fiber artistry meets aerodynamic perfection.
                                A masterpiece of automotive engineering.
                            </p>
                        </motion.div>
                    )}

                    {/* ENGINE PHASE (66% - 100%) */}
                    {currentPhase === "engine" && (
                        <motion.div
                            key="engine"
                            variants={fadeVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.6, ease: "easeInOut" }}
                            className="w-full max-w-6xl"
                        >
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                                <h2 className="font-orbitron text-5xl md:text-7xl font-bold tracking-wider text-pagani-gold uppercase border-b-4 border-pagani-gold pb-4">
                                    Engine
                                </h2>
                                <div className="text-right space-y-3">
                                    <div className="border border-bright-gold/50 px-6 py-3 backdrop-blur-sm bg-pagani-black/30">
                                        <p className="font-rajdhani text-sm tracking-widest text-pagani-gold/70 uppercase">Engine</p>
                                        <p className="font-orbitron text-2xl font-bold text-white">W16 Quad-Turbo</p>
                                    </div>
                                    <div className="border border-bright-gold/50 px-6 py-3 backdrop-blur-sm bg-pagani-black/30">
                                        <p className="font-rajdhani text-sm tracking-widest text-pagani-gold/70 uppercase">Power</p>
                                        <p className="font-orbitron text-2xl font-bold text-white">1,500 HP</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
