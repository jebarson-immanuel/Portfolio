import React from 'react';
import { motion } from 'framer-motion';

const TestimonialCard = ({ name, role, company, content, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.4, ease: 'easeOut' }}
    >
        <div className="bg-brand-card p-6 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 h-full flex flex-col">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center text-brand-charcoal font-bold text-sm">
                    {name.charAt(0)}
                </div>
                <div>
                    <h4 className="text-brand-charcoal font-semibold text-sm">{name}</h4>
                    <p className="text-brand-muted text-xs">{role} at {company}</p>
                </div>
            </div>
            <p className="text-brand-muted text-sm leading-relaxed flex-grow">
                "{content}"
            </p>
        </div>
    </motion.div>
);

const Testimonials = () => {
    const testimonials = [
        {
            name: "Mohit Verma",
            role: "Co-founder & CTO",
            company: "Olik",
            content: "We had the pleasure of working with Jebarson during a critical phase of our product journey. His expertise in identifying security vulnerabilities was instrumental in strengthening our platform....Highly recommended for any team serious about security."
        },
        {
            name: "Eric Etherington",
            role: "Fractional CISO",
            company: "Start-ups",
            content: "Jebarson identified a significant vulnerability within one of my client's systems and promptly initiated contact to disclose the issue responsibly.... They have proven to be a valuable asset to the cybersecurity community, and their dedication to ethical and responsible disclosure is commendable."
        },
        {
            name: "Nikhil Karkare",
            role: "Co-founder",
            company: "Walnut Schools",
            content: "Jebarson found out vulnerabilities on our website, and also guided us to fix them. He also followed up to get the vulnerabilities fixed, which is a great characteristic. Really appreciate this."
        }
    ];

    return (
        <section id="testimonials" className="py-12 md:py-20 relative overflow-hidden">
            <div className="bokeh-orb bokeh-orb-1 bottom-10 -right-28" style={{opacity: 0.14}}></div>
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="mb-10"
                >
                    <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-charcoal tracking-tight">
                        Recommendations
                    </h2>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {testimonials.map((test, index) => (
                        <TestimonialCard key={index} {...test} delay={index * 0.08} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
