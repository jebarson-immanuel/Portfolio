import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import linkedinLogo from '../../assests/linkedin.png';
import mediumLogo from '../../assests/medium.png';
import hackeroneLogo from '../../assests/hackerone.jpg';
import bugcrowdLogo from '../../assests/bugcrowd.png';
import gmailLogo from '../../assests/gmail.png';

const Contact = () => {
    return (
        <section id="contact" className="py-12 md:py-20 relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                    <h2 className="text-2xl md:text-5xl font-bold mb-6 text-white tracking-tight">
                        <span className="text-cyber-green font-normal mr-3">06</span> — GET_IN_TOUCH
                    </h2>
                    <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
                        Available for freelance penetration testing, security research, and vulnerability assessment projects. Secure your assets before the adversaries do.
                    </p>

                    <div className="mb-12">
                        <a
                            href="mailto:jebarson.immanuel.official@gmail.com"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-cyber-green text-black font-semibold text-lg hover:bg-cyber-green/90 transition-all duration-300 group rounded-lg"
                        >
                            <Mail size={20} className="group-hover:scale-110 transition-transform" />
                            SEND_MESSAGE
                        </a>
                        <p className="mt-4 text-gray-500 text-xs sm:text-sm">
                            <img src={gmailLogo} alt="Gmail" className="w-4 h-4 inline-block mr-2 align-middle" />
                            jebarson.immanuel.official@gmail.com
                        </p>
                    </div>

                    <div className="flex justify-center gap-8 mt-8">
                        <a href="https://www.linkedin.com/in/jebarson-immanuel" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transform duration-200">
                            <img src={linkedinLogo} alt="LinkedIn" className="w-10 h-10 object-contain bg-white rounded-lg p-1" />
                        </a>
                        <a href="https://jebarsonimmanuel.medium.com/" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transform duration-200">
                            <img src={mediumLogo} alt="Medium" className="w-10 h-10 object-contain bg-white rounded-lg p-1" />
                        </a>
                        <a href="https://hackerone.com/jebarson_007" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transform duration-200">
                            <img src={hackeroneLogo} alt="HackerOne" className="w-10 h-10 object-contain bg-white rounded-lg p-1" />
                        </a>
                        <a href="https://bugcrowd.com/h/jebarson_007" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transform duration-200">
                            <img src={bugcrowdLogo} alt="Bugcrowd" className="w-10 h-10 object-contain bg-white rounded-lg p-1" />
                        </a>
                    </div>

                    <footer className="mt-20 text-gray-600 text-sm">
                        <p>&copy; {new Date().getFullYear()} JEBARSON IMMANUEL. SYSTEM SECURE.</p>
                    </footer>

                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
