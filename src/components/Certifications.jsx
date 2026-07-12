import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import cnspCert from '../../assests/certificates/CNSP.png';
import courseraCert from '../../assests/certificates/Coursera.png';
import ehfCert from '../../assests/certificates/EHF.png';
import networkSecCert from '../../assests/certificates/NetworkSec.png';

const Certifications = () => {
    const [selectedIndex, setSelectedIndex] = useState(null);

    const certs = [
        { id: 1, image: cnspCert, title: "Certified Network Security Practitioner" },
        { id: 2, image: ehfCert, title: "Ethical Hacking Fundamentals" },
        { id: 3, image: networkSecCert, title: "Network Security" },
        { id: 4, image: courseraCert, title: "Coursera Certification" },
    ];

    const openPreview = (index) => setSelectedIndex(index);
    const closePreview = () => setSelectedIndex(null);
    const goNext = () => setSelectedIndex((prev) => (prev + 1) % certs.length);
    const goPrev = () => setSelectedIndex((prev) => (prev - 1 + certs.length) % certs.length);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (selectedIndex === null) return;
            if (e.key === 'Escape') closePreview();
            if (e.key === 'ArrowRight') goNext();
            if (e.key === 'ArrowLeft') goPrev();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedIndex]);

    useEffect(() => {
        if (selectedIndex !== null) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [selectedIndex]);

    return (
        <section id="certifications" className="py-12 md:py-20 relative border-t border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="mb-12"
                >
                    <h2 className="text-2xl md:text-5xl font-bold mb-6 text-white">
                        <span className="text-cyber-green font-normal mr-3">02</span> — CERTIFICATIONS
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl">
                        Validation of skills through recognized industry certifications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {certs.map((cert, index) => (
                        <motion.div
                            key={cert.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative cursor-pointer"
                            onClick={() => openPreview(index)}
                        >
                            <div className="relative bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden h-full flex flex-col hover:border-cyber-green/20 transition-colors duration-300">
                                <div className="aspect-[4/3] overflow-hidden bg-black/50 relative">
                                    <img
                                        src={cert.image}
                                        alt={cert.title}
                                        className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                                        <ZoomIn size={32} className="text-cyber-green opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>
                                </div>
                                <div className="p-4 border-t border-white/5 flex-1">
                                    <h3 className="text-white text-sm leading-tight group-hover:text-cyber-green transition-colors">
                                        {cert.title}
                                    </h3>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
                        onClick={closePreview}
                    >
                        <button
                            onClick={closePreview}
                            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 p-2 text-gray-400 hover:text-white transition-colors"
                        >
                            <X size={28} />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); goPrev(); }}
                            className="absolute left-2 sm:left-6 z-10 p-2 text-gray-400 hover:text-white transition-colors"
                        >
                            <ChevronLeft size={32} />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); goNext(); }}
                            className="absolute right-2 sm:right-6 z-10 p-2 text-gray-400 hover:text-white transition-colors"
                        >
                            <ChevronRight size={32} />
                        </button>
                        <motion.div
                            key={selectedIndex}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative w-full flex items-center justify-center">
                                <img
                                    src={certs[selectedIndex].image}
                                    alt={certs[selectedIndex].title}
                                    className="max-w-full max-h-[75vh] object-contain rounded-lg"
                                />
                            </div>
                            <div className="mt-4 text-center">
                                <h3 className="text-cyber-green font-mono text-sm sm:text-base font-bold">
                                    {certs[selectedIndex].title}
                                </h3>
                                <p className="text-gray-600 font-mono text-xs mt-2">
                                    {selectedIndex + 1} / {certs.length} &nbsp;&middot;&nbsp; ESC to close &nbsp;&middot;&nbsp; arrows to navigate
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Certifications;
