import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Shield, Server } from 'lucide-react';

const ExperienceCard = ({ role, company, period, description, icon: Icon, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
        className="group relative"
    >
        <div className="absolute -inset-0.5 bg-gradient-to-br from-cyber-green to-blue-600 rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
        <div className="relative bg-[#0d0d0d] border border-gray-800 p-6 rounded-lg transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-cyber-green/10 transition-colors">
                    <Icon className="text-cyber-green" size={24} />
                </div>
                <span className="text-gray-500 font-mono text-xs">{period}</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyber-green transition-colors">{company}</h3>
            <p className="text-sm text-gray-400 mb-2">{role}</p>
            {description && <p className="text-gray-500 text-sm leading-relaxed">{description}</p>}
        </div>
    </motion.div>
);

const Experience = () => {
    const experiences = [
        {
            company: "HackerOne",
            role: "Security Researcher / Freelance",
            period: "DEC 2020 - CURRENT",
            icon: Shield,
            description: "Identifying vulnerabilities in top-tier organizations and contributing to safer web ecosystems."
        },
        {
            company: "BugCrowd",
            role: "Security Researcher / Freelance",
            period: "DEC 2020 - CURRENT",
            icon: Shield,
            description: "Collaborating with companies to stress-test their security posture and reporting critical bugs."
        },
        {
            company: "HackTheBox",
            role: "Binary Member",
            period: "NOV 2024 - CURRENT",
            icon: Server,
            description: "Active community member engaging in CTFs and advanced penetration testing challenges."
        }
    ];

    const education = [
        {
            company: "SRM IST KTR",
            role: "B.Tech CSE - Cyber Security",
            period: "JUN 2023 - MAY 2027",
            icon: Briefcase,
            description: "CGPA: 8.00/10 (5th Sem). Specializing in network security and cryptography."
        }
    ];

    return (
        <section id="experience" className="py-20 bg-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-2xl md:text-5xl font-bold mb-6 text-white">
                        <span className="text-cyber-green">02.</span> EXPERIENCE_LOG
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {experiences.map((exp, index) => (
                        <ExperienceCard key={index} {...exp} delay={index * 0.1} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-8"
                >
                    <h3 className="text-2xl font-bold mb-6 text-white pl-4 border-l-4 border-cyber-green">EDUCATION</h3>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {education.map((edu, index) => (
                        <ExperienceCard key={index} {...edu} delay={0.4 + index * 0.1} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
