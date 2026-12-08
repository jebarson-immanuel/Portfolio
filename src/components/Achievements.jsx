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

    const handleItemClick = (item) => setSelectedItem(item);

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
        document.body.style.overflow = lightboxIndex !== null ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [lightboxIndex]);

    return (
        <section id="achievements" className="py-12 md:py-20 relative overflow-hidden">
            <div className="bokeh-orb bokeh-orb-3 top-20 -right-24"></div>
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="mb-10"
                >
                    <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-charcoal tracking-tight">
                        Achievements
                    </h2>
                </motion.div>

                <div className="flex gap-2 mb-6">
                    <button
                        onClick={() => toggleTab('hof')}
                        className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${activeTab === 'hof'
                            ? 'bg-brand-charcoal text-white shadow-card'
                            : 'bg-brand-card text-brand-muted shadow-card hover:shadow-card-hover'
                        }`}
                    >
                        Hall of Fame ({hofImages.length})
                    </button>
                    <button
                        onClick={() => toggleTab('ack')}
                        className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${activeTab === 'ack'
                            ? 'bg-brand-charcoal text-white shadow-card'
                            : 'bg-brand-card text-brand-muted shadow-card hover:shadow-card-hover'
                        }`}
                    >
                        Acknowledgements ({ackImages.length})
                    </button>
                </div>

                <div className="flex flex-col-reverse lg:flex-row gap-4 lg:h-[500px] h-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        key={activeTab}
                        className="w-full lg:w-1/3 lg:h-full h-72 overflow-y-auto bg-brand-card rounded-2xl shadow-card"
                    >
                        <div className="flex flex-col p-1">
                            {currentList.map((item, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleItemClick(item)}
                                    onDoubleClick={() => openLightbox(index)}
                                    className={`flex items-center justify-between px-4 py-3 text-left rounded-xl mx-1 my-0.5 transition-all duration-200 ${selectedItem?.name === item.name
                                        ? 'bg-amber-50 text-brand-charcoal'
                                        : 'text-brand-muted hover:bg-brand-light hover:text-brand-charcoal'
                                    }`}
                                >
                                    <span className="text-sm truncate pr-4 font-medium">{item.name}</span>
                                    {selectedItem?.name === item.name && <ChevronRight size={14} className="text-amber-600 flex-shrink-0" />}
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    <div
                        className="w-full lg:w-2/3 lg:h-full h-72 relative bg-brand-card rounded-2xl overflow-hidden shadow-card flex items-center justify-center p-6 cursor-pointer group"
                        onClick={openPreviewInLightbox}
                    >
                        <div className="absolute inset-0 bg-brand-card/0 group-hover:bg-brand-card/50 transition-all duration-200 z-20 flex items-center justify-center pointer-events-none rounded-2xl">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center gap-1">
                                <ZoomIn size={22} className="text-brand-charcoal" />
                                <span className="text-brand-muted text-xs font-medium">Click to expand</span>
                            </div>
                        </div>

                        <AnimatePresence mode="wait">
                            {selectedItem && (
                                <motion.div
                                    key={selectedItem.name}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.15 }}
                                    className="relative z-10 w-full h-full flex items-center justify-center"
                                >
                                    <img
                                        src={selectedItem.src}
                                        alt={selectedItem.name}
                                        className="max-w-full max-h-full object-contain"
                                    />
                                    <div className="absolute bottom-3 right-3 bg-brand-bg px-3 py-1.5 rounded-full text-brand-charcoal text-xs font-medium shadow-card">
                                        {selectedItem.name}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {!selectedItem && (
                            <div className="text-brand-muted text-sm">Select an item to preview</div>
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
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-charcoal/70 backdrop-blur-md p-4"
                        onClick={closeLightbox}
                    >
                        <button onClick={closeLightbox} className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                            <X size={20} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); goPrev(); }} className="absolute left-2 sm:left-6 z-10 p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                            <ChevronLeft size={24} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); goNext(); }} className="absolute right-2 sm:right-6 z-10 p-2.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
                            <ChevronRight size={24} />
                        </button>
                        <motion.div
                            key={`${activeTab}-${lightboxIndex}`}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={currentList[lightboxIndex].src}
                                alt={currentList[lightboxIndex].name}
                                className="max-w-full max-h-[75vh] object-contain rounded-2xl"
                            />
                            <div className="mt-4 text-center">
                                <h3 className="text-white text-sm font-medium">{currentList[lightboxIndex].name}</h3>
                                <p className="text-white/40 text-xs mt-1">
                                    {activeTab === 'hof' ? 'Hall of Fame' : 'Acknowledgement'} &middot; {lightboxIndex + 1} / {currentList.length}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Achievements;
