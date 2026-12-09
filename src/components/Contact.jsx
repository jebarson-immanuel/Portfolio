import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';
import linkedinLogo from '../../assests/linkedin.png';
import mediumLogo from '../../assests/medium.png';
import hackeroneLogo from '../../assests/hackerone.webp';
import bugcrowdLogo from '../../assests/bugcrowd.webp';

const Contact = () => {
    const socials = [
        { name: 'LinkedIn', href: 'https://www.linkedin.com/in/jebarson-immanuel', logo: linkedinLogo, size: 'max-w-[18px] max-h-[18px]' },
        { name: 'Medium', href: 'https://jebarsonimmanuel.medium.com/', logo: mediumLogo, size: 'max-w-[18px] max-h-[18px]' },
        { name: 'HackerOne', href: 'https://hackerone.com/jebarson_007', logo: hackeroneLogo, size: 'max-w-[14px] max-h-[14px]' },
        { name: 'Bugcrowd', href: 'https://bugcrowd.com/h/jebarson_007', logo: bugcrowdLogo, size: 'max-w-[16px] max-h-[16px]' },
    ];

    return (
        <section id="contact" className="py-8 md:py-20 relative">
            <div className="bokeh-orb bokeh-orb-4 -bottom-20 -left-32"></div>
            <div className="bokeh-orb bokeh-orb-1 -top-32 right-0" style={{opacity: 0.1, width: 250, height: 250}}></div>
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                    >
                        <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-charcoal mb-3 tracking-tight">
                            Contact
                        </h2>
                        <p className="text-brand-muted text-base mb-8 leading-relaxed">
                            Available for freelance penetration testing, security research, and vulnerability assessment projects.
                        </p>

                        <a
                            href="mailto:jebarson.immanuel.official@gmail.com"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-charcoal text-white text-sm font-semibold rounded-full hover:bg-brand-charcoal/85 transition-all duration-200 shadow-card mb-4"
                        >
                            <Mail size={16} />
                            Contact
                        </a>
                        <p className="text-brand-muted text-sm">
                            jebarson.immanuel.official@gmail.com
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, duration: 0.4, ease: 'easeOut' }}
                        className="flex flex-col justify-center"
                    >
                        <p className="text-sm font-semibold text-brand-charcoal mb-4">Find me on</p>
                        <div className="flex flex-wrap gap-3">
                            {socials.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2.5 px-4 py-2.5 bg-brand-card rounded-xl shadow-card hover:shadow-card-hover transition-all duration-200"
                                >
                                    <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                                        <img src={social.logo} alt={social.name} className={`${social.size} object-contain`} />
                                    </div>
                                    <span className="text-sm font-medium text-brand-charcoal">{social.name}</span>
                                    <ArrowUpRight size={14} className="text-brand-muted" />
                                </a>
                            ))}
                        </div>
                    </motion.div>
                </div>

                <footer className="mt-16 pt-8 border-t border-brand-border">
                    <p className="text-brand-muted text-sm">&copy; {new Date().getFullYear()} Jebarson Immanuel</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
