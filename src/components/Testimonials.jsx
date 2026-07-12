import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Quote } from 'lucide-react';

const TestimonialCard = ({ name, role, company, content, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
        className="group relative"
    >
        <div className="relative bg-white/[0.02] border border-white/[0.06] p-6 rounded-xl transition-all duration-300 h-full hover:border-cyber-green/20">
            <Quote className="absolute top-4 right-4 text-white/5 group-hover:text-cyber-green/10 transition-colors" size={40} />
            <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-cyber-green/10 flex items-center justify-center text-cyber-green font-bold text-xl min-w-[3rem]">
                    {name.charAt(0)}
                </div>
                <div>
                    <h4 className="text-white font-bold">{name}</h4>
                    <p className="text-cyber-green text-xs">{role} @ {company}</p>
                </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed italic">
                "{content}"
            </p>
        </div>
    </motion.div>
);

const Testimonials = () => {
    const testimonials = [
        {
            name: "Mohit Verma",
            role: "CO-founder & CTO",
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
        <section id="testimonials" className="py-12 md:py-20 relative border-t border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-2xl md:text-5xl font-bold mb-6 text-white">
                        <span className="text-cyber-green font-normal mr-3">04</span> — RECOMMENDATIONS
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Endorsements from the industry.
                    </p>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((test, index) => (
                        <TestimonialCard key={index} {...test} delay={index * 0.1} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
