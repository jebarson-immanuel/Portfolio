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
                        className="absolute inset-0 bg-brand-charcoal/60 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="relative w-full max-w-5xl h-[85vh] bg-brand-card rounded-2xl flex flex-col shadow-lg overflow-hidden"
                    >
                        <div className="flex items-center justify-between p-4 border-b border-brand-border">
                            <div className="flex items-center gap-2 text-brand-charcoal">
                                <FileText size={18} />
                                <span className="text-sm font-semibold">Resume</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <a
                                    href={resumeUrl}
                                    download="JebarsonImmanuel-Resume.pdf"
                                    className="hidden sm:flex items-center gap-1.5 text-sm text-brand-muted hover:text-brand-charcoal transition-colors font-medium"
                                >
                                    <Download size={14} />
                                    Download
                                </a>
                                <button
                                    onClick={onClose}
                                    className="text-brand-muted hover:text-brand-charcoal transition-colors p-1.5 hover:bg-brand-light rounded-lg"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 bg-brand-light overflow-hidden relative">
                            <iframe
                                src={`${resumeUrl}#toolbar=0`}
                                className="w-full h-full"
                                title="Resume Preview"
                            >
                                <div className="flex flex-col items-center justify-center h-full text-center p-8 text-brand-muted">
                                    <FileText size={40} className="mb-4 text-brand-border" />
                                    <p className="mb-4">Preview not available.</p>
                                    <a
                                        href={resumeUrl}
                                        download="JebarsonImmanuel-Resume.pdf"
                                        className="inline-flex items-center gap-2 px-5 py-2 bg-brand-charcoal text-white text-sm font-semibold rounded-full"
                                    >
                                        <Download size={16} />
                                        Download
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
