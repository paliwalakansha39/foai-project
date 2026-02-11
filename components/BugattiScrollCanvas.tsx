"use client";

import { useEffect, useRef } from "react";
import { MotionValue, useTransform } from "framer-motion";

interface BugattiScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function BugattiScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: BugattiScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const frameIndexRef = useRef(0);

    // Map scroll progress (0-1) to frame index (0 to totalFrames-1)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, totalFrames - 1]);

    // Preload all images
    useEffect(() => {
        const images: HTMLImageElement[] = [];

        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            // Construct filename: ezgif-frame-001.jpg
            const frameNumber = String(i).padStart(3, "0");
            img.src = `${imageFolderPath}/ezgif-frame-${frameNumber}.jpg`;
            images.push(img);
        }

        imagesRef.current = images;
    }, [totalFrames, imageFolderPath]);

    // Render frame based on scroll
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext("2d");
        if (!context) return;

        const render = () => {
            const index = Math.min(
                Math.floor(frameIndex.get()),
                totalFrames - 1
            );

            if (index !== frameIndexRef.current) {
                frameIndexRef.current = index;

                const img = imagesRef.current[index];
                if (img && img.complete) {
                    // Set canvas size with device pixel ratio for sharpness
                    const dpr = window.devicePixelRatio || 1;
                    const rect = canvas.getBoundingClientRect();

                    canvas.width = rect.width * dpr;
                    canvas.height = rect.height * dpr;

                    context.scale(dpr, dpr);

                    // Clear canvas
                    context.clearRect(0, 0, rect.width, rect.height);

                    // Calculate object-fit: cover
                    const imgAspect = img.width / img.height;
                    const canvasAspect = rect.width / rect.height;

                    let drawWidth, drawHeight, offsetX, offsetY;

                    if (imgAspect > canvasAspect) {
                        // Image is wider than canvas aspect ratio -> scale by height to cover
                        drawHeight = rect.height;
                        drawWidth = rect.height * imgAspect;
                        offsetX = (rect.width - drawWidth) / 2;
                        offsetY = 0;
                    } else {
                        // Image is taller than canvas aspect ratio -> scale by width to cover
                        drawWidth = rect.width;
                        drawHeight = rect.width / imgAspect;
                        offsetX = 0;
                        offsetY = 0; // Align to top to show the car
                    }

                    context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
                }
            }
        };

        const unsubscribe = frameIndex.on("change", render);
        render(); // Initial render

        return () => unsubscribe();
    }, [frameIndex, totalFrames]);

    // Handle window resize
    useEffect(() => {
        const handleResize = () => {
            frameIndexRef.current = -1; // Force re-render
            const index = Math.floor(frameIndex.get());
            const canvas = canvasRef.current;
            const context = canvas?.getContext("2d");

            if (canvas && context) {
                const img = imagesRef.current[index];
                if (img && img.complete) {
                    const dpr = window.devicePixelRatio || 1;
                    const rect = canvas.getBoundingClientRect();

                    canvas.width = rect.width * dpr;
                    canvas.height = rect.height * dpr;
                    context.scale(dpr, dpr);
                    context.clearRect(0, 0, rect.width, rect.height);

                    const imgAspect = img.width / img.height;
                    const canvasAspect = rect.width / rect.height;

                    let drawWidth, drawHeight, offsetX, offsetY;

                    if (imgAspect > canvasAspect) {
                        // Image is wider than canvas aspect ratio -> scale by height to cover
                        drawHeight = rect.height;
                        drawWidth = rect.height * imgAspect;
                        offsetX = (rect.width - drawWidth) / 2;
                        offsetY = 0;
                    } else {
                        // Image is taller than canvas aspect ratio -> scale by width to cover
                        drawWidth = rect.width;
                        drawHeight = rect.width / imgAspect;
                        offsetX = 0;
                        offsetY = 0; // Align to top
                    }

                    context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
                }
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [frameIndex]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ zIndex: 0 }}
        />
    );
}
