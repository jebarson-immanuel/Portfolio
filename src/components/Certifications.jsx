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
        document.body.style.overflow = selectedIndex !== null ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [selectedIndex]);

    return (
        <section id="certifications" className="py-12 md:py-20 relative overflow-hidden">
            <div className="bokeh-orb bokeh-orb-4 -top-16 right-10"></div>
            <div className="bokeh-orb bokeh-orb-3 bottom-0 -left-20"></div>
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="mb-10"
                >
                    <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-charcoal tracking-tight">
                        Certifications
                    </h2>
                </motion.div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {certs.map((cert, index) => (
                        <motion.div
                            key={cert.id}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08, duration: 0.4 }}
                            className="group cursor-pointer"
                            onClick={() => openPreview(index)}
                        >
                            <div className="bg-brand-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 h-full flex flex-col">
                                <div className="aspect-[4/3] overflow-hidden bg-brand-light relative">
                                    <img
                                        src={cert.image}
                                        alt={cert.title}
                                        className="w-full h-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-brand-card/0 group-hover:bg-brand-card/60 transition-all duration-200 flex items-center justify-center">
                                        <ZoomIn size={22} className="text-brand-charcoal opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                    </div>
                                </div>
                                <div className="p-3.5 flex-1">
                                    <h3 className="text-brand-charcoal text-sm font-medium leading-tight">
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
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-charcoal/70 backdrop-blur-md p-4"
                        onClick={closePreview}
                    >
                        <button onClick={closePreview} className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                            <X size={20} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); goPrev(); }} className="absolute left-2 sm:left-6 z-10 p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                            <ChevronLeft size={24} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); goNext(); }} className="absolute right-2 sm:right-6 z-10 p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                            <ChevronRight size={24} />
                        </button>
                        <motion.div
                            key={selectedIndex}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={certs[selectedIndex].image}
                                alt={certs[selectedIndex].title}
                                className="max-w-full max-h-[75vh] object-contain rounded-2xl"
                            />
                            <div className="mt-4 text-center">
                                <h3 className="text-white text-sm font-medium">{certs[selectedIndex].title}</h3>
                                <p className="text-white/40 text-xs mt-2">{selectedIndex + 1} / {certs.length}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Certifications;
