import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle, ChevronRight } from 'lucide-react';

// Import Hall of Fame images
const hofModules = import.meta.glob('../../assests/hall of fame/*.{png,jpg,jpeg,svg}', { eager: true });
const hofImages = Object.entries(hofModules).map(([path, mod]) => {
    const fileName = path.split('/').pop().split('.')[0];
    return { name: fileName, src: mod.default };
});

// Import Acknowledgements images
const ackModules = import.meta.glob('../../assests/acknowledgements/*.{png,jpg,jpeg,svg}', { eager: true });
const ackImages = Object.entries(ackModules).map(([path, mod]) => {
    const fileName = path.split('/').pop().split('.')[0];
    return { name: fileName, src: mod.default };
});

const HallOfFame = () => {
    const [activeTab, setActiveTab] = useState('hof'); // 'hof' or 'ack'
    const [selectedItem, setSelectedItem] = useState(hofImages[0]);

    const handleItemClick = (item) => {
        setSelectedItem(item);
    };

    const toggleTab = (tab) => {
        setActiveTab(tab);
        setSelectedItem(tab === 'hof' ? hofImages[0] : ackImages[0]);
    };

    const currentList = activeTab === 'hof' ? hofImages : ackImages;

    return (
        <section id="achievements" className="py-20 bg-cyber-black relative border-t border-gray-900 overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-10 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 text-center md:text-left"
                >
                    <h2 className="text-2xl md:text-5xl font-bold mb-4 text-white">
                        <span className="text-cyber-green">03.</span> ACHIEVEMENTS
                    </h2>
                    <p className="text-gray-400 max-w-2xl">
                        Recognized by industry leaders for responsible disclosure and security contributions.
                    </p>
                </motion.div>

                <div className="flex justify-center md:justify-start gap-4 mb-8">
                    <button
                        onClick={() => toggleTab('hof')}
                        className={`px-6 py-3 rounded-full font-bold transition-all duration-300 ${activeTab === 'hof'
                            ? 'bg-cyber-green text-black shadow-[0_0_15px_rgba(0,255,65,0.4)]'
                            : 'bg-gray-900 text-gray-400 hover:text-white border border-gray-700'
                            }`}
                    >
                        Hall of Fame ({hofImages.length})
                    </button>
                    <button
                        onClick={() => toggleTab('ack')}
                        className={`px-6 py-3 rounded-full font-bold transition-all duration-300 ${activeTab === 'ack'
                            ? 'bg-cyber-green text-black shadow-[0_0_15px_rgba(0,255,65,0.4)]'
                            : 'bg-gray-900 text-gray-400 hover:text-white border border-gray-700'
                            }`}
                    >
                        Acknowledgements ({ackImages.length})
                    </button>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 h-[600px]">
                    {/* List Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={activeTab} // Re-animate on tab change
                        className="w-full lg:w-1/3 overflow-y-auto pr-2 custom-scrollbar bg-gray-900/30 rounded-lg border border-gray-800"
                    >
                        <div className="flex flex-col">
                            {currentList.map((item, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleItemClick(item)}
                                    className={`flex items-center justify-between p-4 text-left border-b border-gray-800 transition-colors duration-200 ${selectedItem?.name === item.name
                                        ? 'bg-cyber-green/10 text-cyber-green border-l-4 border-l-cyber-green'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-white border-l-4 border-l-transparent'
                                        }`}
                                >
                                    <span className="font-mono text-sm md:text-base truncate pr-4">{item.name}</span>
                                    {selectedItem?.name === item.name && <ChevronRight size={16} />}
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Preview Section */}
                    <div className="w-full lg:w-2/3 relative bg-black border border-gray-800 rounded-lg overflow-hidden flex items-center justify-center p-8">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,65,0.1)_0%,transparent_70%)]"></div>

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
                                        className="max-w-full max-h-full object-contain drop-shadow-[0_0_20px_rgba(0,255,65,0.2)]"
                                    />
                                    <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur px-4 py-2 rounded border border-cyber-green/30 text-cyber-green font-mono text-xs">
                                        {selectedItem.name.toUpperCase()}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {!selectedItem && (
                            <div className="text-gray-500 font-mono animate-pulse">
                                SELECT_TARGET_TO_VIEW_Intel...
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(0, 0, 0, 0.3);
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(0, 255, 65, 0.2);
                    border-radius: 3px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(0, 255, 65, 0.4);
                }
            `}</style>
        </section>
    );
};

export default HallOfFame;
