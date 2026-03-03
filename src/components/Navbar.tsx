'use client';

import { useState, useEffect } from 'react';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Ilova haqida', href: '#about' },
        { name: 'Imkoniyatlar', href: '#features' },
        { name: 'Qanday ishlaydi?', href: '#how-it-works' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md ${isScrolled ? 'bg-white/90 shadow-sm py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2 group">
                    <div className="bg-primary-500 text-white p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-primary-500/30">
                        <UtensilsCrossed size={24} />
                    </div>
                    <span className="text-2xl font-bold tracking-tight text-dark-900">
                        BOBO <span className="text-primary-500">foods</span>
                    </span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-dark-800 font-medium hover:text-primary-500 transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="#download"
                        className="bg-dark-900 hover:bg-dark-800 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                    >
                        Yuklab olish
                    </a>
                </div>

                {/* Mobile menu toggle */}
                <button
                    className="md:hidden text-dark-900"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Links */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <div className="flex flex-col px-6 py-4 gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-lg font-medium text-dark-800 py-2"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href="#download"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="bg-primary-500 text-white text-center py-3 rounded-xl font-medium mt-2 shadow-lg shadow-primary-500/30"
                            >
                                Hozir yuklab olish
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
