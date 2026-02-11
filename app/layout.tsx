import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
    subsets: ["latin"],
    variable: "--font-orbitron",
    weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
    subsets: ["latin"],
    variable: "--font-rajdhani",
    weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: "Bugatti - Luxury Performance Redefined",
    description: "Experience the pinnacle of automotive excellence. Bugatti hypercar showcase featuring cutting-edge design and unmatched performance.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${orbitron.variable} ${rajdhani.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
