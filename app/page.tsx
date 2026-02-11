"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import BugattiScrollCanvas from "@/components/BugattiScrollCanvas";
import BugattiExperience from "@/components/BugattiExperience";
import SpecsGrid from "@/components/SpecsGrid";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

export default function Home() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Get scroll progress for the container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <main className="bg-pagani-black">
            <Navbar />

            {/* Scroll Container - 500vh for extended scroll experience */}
            <section ref={containerRef} className="h-[500vh] relative">
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    {/* Canvas Background - z-index 0 */}
                    <BugattiScrollCanvas
                        scrollYProgress={scrollYProgress}
                        totalFrames={181}
                        imageFolderPath="/images/bugatti-sequence"
                    />

                    {/* HUD Overlay - z-index 10 */}
                    <BugattiExperience scrollYProgress={scrollYProgress} />
                </div>
            </section>

            {/* Static Sections Below - z-index 20 */}
            <div className="relative z-20 bg-pagani-black">
                <SpecsGrid />
                <Features />
                <Footer />
            </div>
        </main>
    );
}
