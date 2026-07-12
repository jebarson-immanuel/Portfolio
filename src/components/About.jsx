import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Server, GraduationCap } from 'lucide-react';
import profilePic from '../../assests/jebarsonpfp.jpeg';

const ExperienceCard = ({ role, company, period, description, icon: Icon, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
        className="group relative"
    >
        <div className="relative bg-white/[0.02] border border-white/[0.06] p-6 rounded-xl transition-all duration-300 h-full flex flex-col hover:border-cyber-green/20 hover:bg-white/[0.04]">
            <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-cyber-green/5 rounded-lg group-hover:bg-cyber-green/10 transition-colors">
                    <Icon className="text-cyber-green" size={24} />
                </div>
                <span className="text-gray-500 font-mono text-xs ml-2">{period}</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyber-green transition-colors">{company}</h3>
            <p className="text-sm text-gray-400 mb-2 font-semibold">{role}</p>
            <p className="text-gray-500 text-sm leading-relaxed flex-grow">{description}</p>
        </div>
    </motion.div>
);

const About = () => {
    const experiences = [
        {
            company: "HackerOne",
            role: "Security Researcher / Freelance",
            period: "DEC 2020 - CURRENT",
            icon: Shield,
            description: "Since December 2020, I have reported valid vulnerabilities with an 84.6% acceptance rate, earning official acknowledgments from program owners. I ranked in the Top 5 of a private program with a reputation score of 57, reflecting consistent, high-impact submissions and strong validation accuracy."
        },
        {
            company: "BugCrowd",
            role: "Security Researcher / Freelance",
            period: "DEC 2020 - CURRENT",
            icon: Shield,
            description: "On Bugcrowd, I have reported 44 vulnerabilities across 11 programs with a 95.65% submission accuracy, accumulating 103 total points. My findings include 5 P1-critical vulnerabilities that posed immediate risk to over 500K user accounts, identified through structured reconnaissance and attack surface analysis."
        },
        {
            company: "HackTheBox",
            role: "Binary Member",
            period: "NOV 2024 - APR 2026",
            icon: Server,
            description: "As a Member of the SRM Hack The Box Club since November 2024, I participate in CTF competitions and web exploitation labs, continuously refining offensive security skills and publishing technical write-ups as part of knowledge-sharing initiatives."
        }
    ];

    const education = [
        {
            company: "SRM Institute of Science and Technology",
            role: "B.Tech CSE - Cyber Security",
            period: "JUN 2023 - MAY 2027",
            icon: GraduationCap,
            description: "Kattankulathur. CGPA: 8.00/10 (5th Semester)."
        },
        {
            company: "NSN Matriculation Higher Secondary School",
            role: "Computer Science",
            period: "JUN 2009 - MAY 2023",
            icon: GraduationCap,
            description: "Chrompet. Grade XII - 84.67%"
        }
    ];

    return (
        <section id="about" className="py-12 md:py-20 relative border-t border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="mb-12"
                >
                    <h2 className="text-2xl md:text-5xl font-bold mb-4 text-white">
                        <span className="text-cyber-green font-normal mr-3">01</span> — ABOUT_ME
                    </h2>
                    <p className="text-gray-400 text-lg max-w-xl">
                        Specializing in Web Application Security, Vulnerability Assessment, and Bug Bounty Hunting.
                    </p>
                </motion.div>

                <div className="mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative bg-white/[0.02] border border-white/[0.06] p-8 rounded-2xl">
                            <div className="flex flex-col sm:flex-row gap-6 items-start mb-6">
                                <img
                                    src={profilePic}
                                    alt="Jebarson Immanuel"
                                    className="w-24 h-24 rounded-2xl border border-cyber-green/20 object-cover object-top shadow-lg flex-shrink-0"
                                />
                                <div>
                                    <p className="text-gray-300 leading-relaxed mb-4">
                                        I am a <span className="text-white font-semibold">Web Penetration Tester</span> and <span className="text-white font-semibold">Security Researcher</span> with hands-on experience in identifying real-world vulnerabilities across modern web applications.
                                    </p>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        My expertise includes discovering OWASP Top 10 vulnerabilities, analyzing authentication mechanisms, and uncovering complex business logic flaws that automated tools often miss.
                                    </p>
                                </div>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                Over the past four years, I have responsibly disclosed security issues to organizations worldwide, helping them strengthen their security posture. My approach combines structured reconnaissance, manual testing to deliver high-impact findings.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <div className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.06] rounded-xl px-5 py-3">
                                    <span className="text-2xl font-bold text-cyber-green">4+</span>
                                    <span className="text-xs text-gray-500 uppercase tracking-wider">Years<br/>Experience</span>
                                </div>
                                <div className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.06] rounded-xl px-5 py-3">
                                    <span className="text-2xl font-bold text-cyber-green">50+</span>
                                    <span className="text-xs text-gray-500 uppercase tracking-wider">Organizations<br/>Secured</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>

                <motion.div
                    id="experience"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="mb-12 scroll-mt-24"
                >
                    <h3 className="text-2xl font-bold mb-6 text-white pl-4 border-l-2 border-cyber-green">EXPERIENCE</h3>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {experiences.map((exp, index) => (
                        <ExperienceCard key={index} {...exp} delay={index * 0.1} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="mb-8"
                >
                    <h3 className="text-2xl font-bold mb-6 text-white pl-4 border-l-2 border-cyber-green">EDUCATION</h3>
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

export default About;
