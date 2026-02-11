export default function Footer() {
    return (
        <footer className="relative py-12 px-6 md:px-12 lg:px-24 bg-carbon-gray border-t border-pagani-gold/20">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    {/* Brand */}
                    <div className="font-orbitron text-xl font-bold tracking-wider text-white uppercase">
                        Bugatti
                    </div>

                    {/* Links */}
                    <div className="flex gap-8 font-rajdhani text-sm tracking-wider text-white/70">
                        <a href="#" className="hover:text-pagani-gold transition-colors uppercase">
                            Privacy
                        </a>
                        <a href="#" className="hover:text-pagani-gold transition-colors uppercase">
                            Terms
                        </a>
                        <a href="#" className="hover:text-pagani-gold transition-colors uppercase">
                            Contact
                        </a>
                    </div>

                    {/* Copyright */}
                    <p className="font-rajdhani text-sm text-white/50">
                        © 2026 Bugatti. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
