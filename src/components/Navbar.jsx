import React, { useState, useEffect } from 'react';
import { useTheme } from './ThemeContext';
import { Moon, Sun, Menu, X, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();

    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Education', href: '#education' },
        { name: 'Projects', href: '#projects' },
        { name: 'Experience', href: '#experience' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <>
            <header
                className={`
    fixed top-3 left-1/2 -translate-x-1/2
    z-50 w-[92%] max-w-5xl
    transition-all duration-500
    ${isScrolled
                        ? 'py-3 rounded-full glass border border-white/10 shadow-2xl backdrop-blur-xl'
                        : 'py-5 bg-transparent'
                    }
  `}
            >
                <div className="w-full px-4 md:px-6 flex items-center justify-between">
                    {/* Logo */}
                    <a
                        href="#"
                        className="flex items-center gap-3 group"
                    >
                        <div className="relative">
                            <Code2 className="w-8 h-8 text-primary transition-all duration-300 group-hover:text-secondary group-hover:rotate-6" />

                            <div className="absolute inset-0 bg-primary/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>

                        <span className="hidden sm:block text-xl font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary">
                            MOCRO
                        </span>
                    </a>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        <ul className="flex items-center gap-2">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="
                      relative px-4 py-2 rounded-full
                      text-sm font-medium
                      text-foreground/70
                      hover:text-white
                      hover:bg-white/5
                      transition-all duration-300
                      group overflow-hidden
                    "
                                    >
                                        <span className="relative z-10">
                                            {link.name}
                                        </span>

                                        {/* Glow hover */}
                                        <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full" />
                                    </a>
                                </li>
                            ))}
                        </ul>

                        {/* Divider */}
                        <div className="w-px h-6 bg-white/10" />

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="
                relative w-11 h-11
                rounded-full
                flex items-center justify-center
                border border-white/10
                bg-white/5
                hover:bg-white/10
                transition-all duration-300
                overflow-hidden
                group
              "
                            aria-label="Toggle Theme"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            {theme === 'dark' ? (
                                <Sun className="w-5 h-5 text-yellow-400 relative z-10" />
                            ) : (
                                <Moon className="w-5 h-5 text-gray-700 relative z-10" />
                            )}
                        </button>
                    </nav>

                    {/* Mobile Actions */}
                    <div className="flex md:hidden items-center gap-3">
                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="
                w-10 h-10 rounded-full
                flex items-center justify-center
                border border-white/10
                bg-white/5
                hover:bg-white/10
                transition-all duration-300
              "
                        >
                            {theme === 'dark' ? (
                                <Sun className="w-5 h-5 text-yellow-400" />
                            ) : (
                                <Moon className="w-5 h-5 text-gray-700" />
                            )}
                        </button>

                        {/* Burger */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="
                w-10 h-10 rounded-full
                flex items-center justify-center
                border border-white/10
                bg-white/5
                hover:bg-white/10
                transition-all duration-300
              "
                        >
                            {mobileMenuOpen ? (
                                <X className="w-5 h-5" />
                            ) : (
                                <Menu className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.3 }}
                        className="
              fixed inset-0 z-40
              bg-black/80
              backdrop-blur-2xl
              flex flex-col items-center justify-center
              md:hidden
            "
                    >
                        <ul className="flex flex-col items-center gap-6">
                            {navLinks.map((link) => (
                                <motion.li
                                    key={link.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <a
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="
                      text-3xl font-semibold
                      text-white/80
                      hover:text-primary
                      transition-colors duration-300
                    "
                                    >
                                        {link.name}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}