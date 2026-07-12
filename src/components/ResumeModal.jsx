import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText } from 'lucide-react';

const ResumeModal = ({ isOpen, onClose, resumeUrl }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-5xl h-[85vh] bg-cyber-black border border-white/10 rounded-xl flex flex-col shadow-2xl"
                    >
                        <div className="flex items-center justify-between p-4 border-b border-white/5 rounded-t-xl">
                            <div className="flex items-center gap-2 text-cyber-green">
                                <FileText size={20} />
                                <span className="font-mono font-bold text-sm">RESUME_PREVIEW.pdf</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <a
                                    href={resumeUrl}
                                    download="JebarsonImmanuel-Resume.pdf"
                                    className="hidden sm:flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                                >
                                    <Download size={16} />
                                    DOWNLOAD
                                </a>
                                <button
                                    onClick={onClose}
                                    className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-lg"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 bg-gray-900 overflow-hidden relative rounded-b-xl">
                            <iframe
                                src={`${resumeUrl}#toolbar=0`}
                                className="w-full h-full"
                                title="Resume Preview"
                            >
                                <div className="flex flex-col items-center justify-center h-full text-center p-8 text-gray-400">
                                    <FileText size={48} className="mb-4 text-cyber-green/50" />
                                    <p className="mb-4">Portable Document Format preview not available.</p>
                                    <a
                                        href={resumeUrl}
                                        download="JebarsonImmanuel-Resume.pdf"
                                        className="inline-flex items-center gap-2 px-6 py-2 bg-cyber-green text-black font-bold rounded-lg hover:bg-white transition-colors"
                                    >
                                        <Download size={20} />
                                        DOWNLOAD MANUALLY
                                    </a>
                                </div>
                            </iframe>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ResumeModal;
