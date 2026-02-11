"use client";

import { motion } from "framer-motion";

const specs = [
    { label: "Top Speed", value: "261 mph" },
    { label: "0-60 mph", value: "2.4 sec" },
    { label: "Weight", value: "1,995 kg" },
    { label: "Torque", value: "1,600 Nm" },
    { label: "Transmission", value: "7-Speed DSG" },
    { label: "Drive", value: "AWD" },
    { label: "Cylinders", value: "16" },
    { label: "Displacement", value: "8.0 L" },
];

export default function SpecsGrid() {
    return (
        <section className="relative py-24 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-pagani-black via-carbon-gray to-pagani-black">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
                className="max-w-7xl mx-auto"
            >
                <h2 className="font-orbitron text-4xl md:text-6xl font-bold tracking-wider mb-12 text-center text-pagani-gold uppercase">
                    Technical Specifications
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {specs.map((spec, index) => (
                        <motion.div
                            key={spec.label}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="border border-pagani-gold/30 p-6 backdrop-blur-sm bg-pagani-black/50 hover:border-bright-gold hover:bg-carbon-gray/50 transition-all duration-300 group"
                        >
                            <p className="font-rajdhani text-xs md:text-sm tracking-widest text-pagani-gold/70 uppercase mb-2 group-hover:text-bright-gold transition-colors">
                                {spec.label}
                            </p>
                            <p className="font-orbitron text-2xl md:text-3xl font-bold text-white">
                                {spec.value}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
