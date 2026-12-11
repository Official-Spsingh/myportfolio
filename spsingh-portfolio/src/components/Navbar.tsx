import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { RESUME } from '../constants';

interface NavbarProps {
    isMenuOpen: boolean;
    setIsMenuOpen: (val: boolean) => void;
    scrolled: boolean;
}

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Career', href: '#career' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
];

const Navbar: React.FC<NavbarProps> = ({ isMenuOpen, setIsMenuOpen, scrolled }) => {
    const [activeSection, setActiveSection] = useState('#home');

    useEffect(() => {
        const handleActiveScroll = () => {
            const scrollPos = window.scrollY + 140;
            for (let i = navLinks.length - 1; i >= 0; i--) {
                const el = document.querySelector(navLinks[i].href) as HTMLElement | null;
                if (el && el.offsetTop <= scrollPos) {
                    setActiveSection(navLinks[i].href);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleActiveScroll, { passive: true });
        handleActiveScroll();
        return () => window.removeEventListener('scroll', handleActiveScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const navHeight = 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            setActiveSection(href);
            setIsMenuOpen(false);
        }
    };

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
                    scrolled
                        ? 'bg-[#111317]/90 backdrop-blur-md border-b border-white/[0.08] py-4'
                        : 'bg-transparent py-6'
                }`}
            >
                <div className="container mx-auto px-6 flex items-center justify-between max-w-6xl">
                    <a
                        href="#home"
                        onClick={(e) => handleNavClick(e, '#home')}
                        className="text-xl md:text-2xl font-bold tracking-tight text-[#F4F1EA] hover:opacity-80 transition-opacity"
                    >
                        spsingh<span className="text-[#93B4D4]">.</span>
                    </a>

                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href;
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className={`relative py-1 text-sm font-medium transition-colors ${
                                        isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                                    }`}
                                >
                                    {link.name}
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-underline"
                                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                            className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#93B4D4] rounded-full"
                                        />
                                    )}
                                </a>
                            );
                        })}
                    </div>

                    <a
                        href={RESUME}
                        download="Shubham Pratap Singh Resume"
                        className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/15 hover:border-white/30 bg-white/[0.03] hover:bg-white/[0.08] text-xs font-medium text-[#F4F1EA] transition-all"
                    >
                        <span>Resume</span>
                        <ArrowUpRight size={14} />
                    </a>

                    <button
                        className="md:hidden text-zinc-300 p-2 hover:bg-white/10 rounded-lg transition-colors"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-40 bg-[#111317]/98 backdrop-blur-xl flex flex-col items-center justify-center md:hidden"
                    >
                        <div className="flex flex-col items-center space-y-6">
                            {navLinks.map((link, idx) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="text-2xl font-semibold tracking-tight text-zinc-300 hover:text-white transition-colors"
                                    onClick={(e) => handleNavClick(e, link.href)}
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
