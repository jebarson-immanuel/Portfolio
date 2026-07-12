import React, { useState, useEffect } from 'react';
import { Menu, X, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import resumePdf from '../../assests/JebarsonImmanuel-Resume.pdf';
import ResumeModal from './ResumeModal';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Achievements', href: '#achievements' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <>
        <nav className={`fixed top-0 left-0 right-0 z-50 overflow-x-hidden transition-all duration-300 bg-black/40 backdrop-blur-md ${scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/[0.06]' : ''}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <a href="#" className="text-2xl font-bold tracking-tighter text-cyber-green">
                            JEBARSON
                        </a>
                    </div>
                    <div className="hidden md:flex items-center">
                        <div className="flex items-baseline space-x-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-400 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 hover:bg-white/5"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                        <button
                            onClick={() => setIsResumeOpen(true)}
                            className="ml-4 inline-flex items-center gap-1.5 px-4 py-1.5 bg-cyber-green/10 text-cyber-green border border-cyber-green/20 hover:bg-cyber-green hover:text-black transition-all duration-300 text-sm font-semibold rounded-lg"
                        >
                            <Eye size={14} />
                            Resume
                        </button>
                    </div>
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-400 hover:text-white focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/5"
                >
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-gray-300 hover:text-white hover:bg-white/5 block px-3 py-2 rounded-lg text-base font-medium"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <button
                            onClick={() => { setIsResumeOpen(true); setIsOpen(false); }}
                            className="w-full text-left inline-flex items-center gap-2 text-cyber-green hover:bg-white/5 px-3 py-2 rounded-lg text-base font-medium"
                        >
                            <Eye size={16} />
                            Resume
                        </button>
                    </div>
                </motion.div>
            )}
        </nav>
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} resumeUrl={resumePdf} />
        </>
    );
};

export default Navbar;
