import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import resumePdf from '../../assests/JebarsonImmanuel-Resume.pdf';
import ResumeModal from './ResumeModal';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Achievements', href: '#achievements' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <>
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-brand-bg/80 backdrop-blur-xl shadow-sm' : 'bg-transparent'}`}>
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <a href="#" className="font-display font-extrabold text-brand-charcoal tracking-tight text-sm sm:text-lg">
                        JEBARSON IMMANUEL
                    </a>
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-brand-muted hover:text-brand-charcoal px-3.5 py-2 text-sm font-medium rounded-lg hover:bg-brand-charcoal/5 transition-all duration-200"
                            >
                                {link.name}
                            </a>
                        ))}
                        <button
                            onClick={() => setIsResumeOpen(true)}
                            className="ml-3 px-5 py-2 bg-brand-charcoal text-white text-sm font-medium rounded-full hover:bg-brand-charcoal/85 transition-all duration-200"
                        >
                            Resume
                        </button>
                    </div>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-brand-charcoal p-2 rounded-xl hover:bg-brand-charcoal/5 transition-colors"
                    >
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden overflow-hidden bg-brand-card/95 backdrop-blur-xl border-t border-brand-border"
                    >
                        <div className="px-5 py-4 space-y-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-brand-charcoal hover:bg-brand-light block px-4 py-3 rounded-xl text-base font-medium transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <button
                                onClick={() => { setIsResumeOpen(true); setIsOpen(false); }}
                                className="w-full mt-2 px-4 py-3 bg-brand-charcoal text-white rounded-xl text-base font-medium"
                            >
                                Resume
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} resumeUrl={resumePdf} />
        </>
    );
};

export default Navbar;
