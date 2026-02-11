"use client";

import { motion } from "framer-motion";

const features = [
    {
        title: "Carbon Fiber Monocoque",
        description: "Lightweight yet incredibly strong chassis for optimal performance and safety.",
    },
    {
        title: "Active Aerodynamics",
        description: "Adaptive wing and diffuser systems that optimize downforce in real-time.",
    },
    {
        title: "Titanium Exhaust",
        description: "Hand-crafted titanium exhaust system for the perfect acoustic signature.",
    },
    {
        title: "Bespoke Interior",
        description: "Handcrafted leather and carbon fiber interior tailored to your preferences.",
    },
];

export default function Features() {
    return (
        <section className="relative py-24 px-6 md:px-12 lg:px-24 bg-pagani-black">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
                className="max-w-7xl mx-auto"
            >
                <h2 className="font-orbitron text-4xl md:text-6xl font-bold tracking-wider mb-16 text-center text-white uppercase">
                    Unmatched Excellence
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="border-l-4 border-pagani-gold pl-6 py-4 hover:border-bright-gold transition-colors duration-300 group"
                        >
                            <h3 className="font-orbitron text-2xl md:text-3xl font-bold text-pagani-gold mb-3 group-hover:text-bright-gold transition-colors">
                                {feature.title}
                            </h3>
                            <p className="font-rajdhani text-lg md:text-xl text-white/80 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
