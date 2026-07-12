import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, X, ZoomIn } from 'lucide-react';

const hofModules = import.meta.glob('../../assests/hall of fame/*.{png,jpg,jpeg,svg}', { eager: true });
const hofImages = Object.entries(hofModules).map(([path, mod]) => {
    const fileName = path.split('/').pop().split('.')[0];
    return { name: fileName, src: mod.default };
});

const ackModules = import.meta.glob('../../assests/acknowledgements/*.{png,jpg,jpeg,svg}', { eager: true });
const ackImages = Object.entries(ackModules).map(([path, mod]) => {
    const fileName = path.split('/').pop().split('.')[0];
    return { name: fileName, src: mod.default };
});

const Achievements = () => {
    const [activeTab, setActiveTab] = useState('hof');
    const [selectedItem, setSelectedItem] = useState(hofImages[0]);
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const currentList = activeTab === 'hof' ? hofImages : ackImages;

    const handleItemClick = (item) => {
        setSelectedItem(item);
    };

    const toggleTab = (tab) => {
        setActiveTab(tab);
        setSelectedItem(tab === 'hof' ? hofImages[0] : ackImages[0]);
    };

    const openLightbox = (index) => setLightboxIndex(index);
    const closeLightbox = () => setLightboxIndex(null);
    const goNext = () => setLightboxIndex((prev) => (prev + 1) % currentList.length);
    const goPrev = () => setLightboxIndex((prev) => (prev - 1 + currentList.length) % currentList.length);

    const openPreviewInLightbox = () => {
        if (!selectedItem) return;
        const index = currentList.findIndex(item => item.name === selectedItem.name);
        if (index !== -1) setLightboxIndex(index);
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (lightboxIndex === null) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') goNext();
            if (e.key === 'ArrowLeft') goPrev();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxIndex, activeTab]);

    useEffect(() => {
        if (lightboxIndex !== null) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [lightboxIndex]);

    return (
        <section id="achievements" className="py-12 md:py-20 relative border-t border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="mb-12 text-center md:text-left"
                >
                    <h2 className="text-2xl md:text-5xl font-bold mb-4 text-white">
                        <span className="text-cyber-green font-normal mr-3">03</span> — ACHIEVEMENTS
                    </h2>
                    <p className="text-gray-400 max-w-2xl">
                        Recognized by industry leaders for responsible disclosure and security contributions.
                    </p>
                </motion.div>

                <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mb-8">
                    <button
                        onClick={() => toggleTab('hof')}
                        className={`px-4 sm:px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === 'hof'
                            ? 'bg-cyber-green text-black'
                            : 'bg-white/[0.03] text-gray-400 hover:text-white border border-white/[0.06]'
                            }`}
                    >
                        Hall of Fame ({hofImages.length})
                    </button>
                    <button
                        onClick={() => toggleTab('ack')}
                        className={`px-4 sm:px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === 'ack'
                            ? 'bg-cyber-green text-black'
                            : 'bg-white/[0.03] text-gray-400 hover:text-white border border-white/[0.06]'
                            }`}
                    >
                        Acknowledgements ({ackImages.length})
                    </button>
                </div>

                <div className="flex flex-col-reverse lg:flex-row gap-8 lg:h-[600px] h-auto">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={activeTab}
                        className="w-full lg:w-1/3 lg:h-full h-80 overflow-y-auto pr-2 custom-scrollbar bg-white/[0.02] rounded-xl border border-white/[0.06]"
                    >
                        <div className="flex flex-col">
                            {currentList.map((item, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleItemClick(item)}
                                    onDoubleClick={() => openLightbox(index)}
                                    className={`flex items-center justify-between p-4 text-left border-b border-white/5 transition-colors duration-200 ${selectedItem?.name === item.name
                                        ? 'bg-cyber-green/10 text-cyber-green border-l-2 border-l-cyber-green'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-white border-l-2 border-l-transparent'
                                        }`}
                                >
                                    <span className="text-sm truncate pr-4">{item.name}</span>
                                    {selectedItem?.name === item.name && <ChevronRight size={16} />}
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    <div
                        className="w-full lg:w-2/3 lg:h-full h-80 relative bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden flex items-center justify-center p-4 sm:p-8 cursor-pointer group"
                        onClick={openPreviewInLightbox}
                    >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(148,163,194,0.05)_0%,transparent_70%)]"></div>

                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 z-20 flex items-center justify-center pointer-events-none">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2">
                                <ZoomIn size={36} className="text-cyber-green" />
                                <span className="text-cyber-green text-xs">CLICK TO EXPAND</span>
                            </div>
                        </div>

                        <AnimatePresence mode="wait">
                            {selectedItem && (
                                <motion.div
                                    key={selectedItem.name}
                                    initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                                    exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                                    transition={{ duration: 0.3 }}
                                    className="relative z-10 w-full h-full flex items-center justify-center"
                                >
                                    <img
                                        src={selectedItem.src}
                                        alt={selectedItem.name}
                                        className="max-w-full max-h-full object-contain"
                                    />
                                    <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur px-4 py-2 rounded-lg border border-white/10 text-cyber-green text-xs font-medium">
                                        {selectedItem.name.toUpperCase()}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {!selectedItem && (
                            <div className="text-gray-500 animate-pulse">
                                SELECT_TARGET_TO_VIEW_Intel...
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {lightboxIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
                        onClick={closeLightbox}
                    >
                        <button onClick={closeLightbox} className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 p-2 text-gray-400 hover:text-white transition-colors">
                            <X size={28} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); goPrev(); }} className="absolute left-2 sm:left-6 z-10 p-2 text-gray-400 hover:text-white transition-colors">
                            <ChevronLeft size={32} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); goNext(); }} className="absolute right-2 sm:right-6 z-10 p-2 text-gray-400 hover:text-white transition-colors">
                            <ChevronRight size={32} />
                        </button>
                        <motion.div
                            key={`${activeTab}-${lightboxIndex}`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative w-full flex items-center justify-center">
                                <img
                                    src={currentList[lightboxIndex].src}
                                    alt={currentList[lightboxIndex].name}
                                    className="max-w-full max-h-[75vh] object-contain rounded-lg"
                                />
                            </div>
                            <div className="mt-4 text-center">
                                <h3 className="text-cyber-green text-sm sm:text-base font-bold">
                                    {currentList[lightboxIndex].name.toUpperCase()}
                                </h3>
                                <p className="text-gray-500 text-xs mt-1">
                                    {activeTab === 'hof' ? 'Hall of Fame' : 'Acknowledgement'}
                                </p>
                                <p className="text-gray-600 font-mono text-xs mt-2">
                                    {lightboxIndex + 1} / {currentList.length} &nbsp;&middot;&nbsp; ESC to close &nbsp;&middot;&nbsp; arrows to navigate
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(0, 0, 0, 0.3);
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(148, 163, 194, 0.2);
                    border-radius: 3px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(148, 163, 194, 0.4);
                }
            `}</style>
        </section>
    );
};

export default Achievements;
