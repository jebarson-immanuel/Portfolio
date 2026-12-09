import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Server, GraduationCap } from 'lucide-react';

const ExperienceCard = ({ role, company, period, description, icon: Icon, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.4, ease: 'easeOut' }}
    >
        <div className="bg-brand-card p-6 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 h-full flex flex-col">
            <div className="flex items-start justify-between mb-4">
                <div className="w-9 h-9 rounded-lg bg-brand-light flex items-center justify-center">
                    <Icon className="text-brand-muted" size={16} />
                </div>
                <span className="text-brand-muted text-xs bg-brand-bg px-2.5 py-1 rounded-full">{period}</span>
            </div>
            <h3 className="text-base font-bold text-brand-charcoal mb-1">{company}</h3>
            <p className="text-sm text-brand-muted mb-3">{role}</p>
            <p className="text-brand-muted text-sm leading-relaxed flex-grow">{description}</p>
        </div>
    </motion.div>
);

const About = () => {
    const experiences = [
        {
            company: "HackerOne",
            role: "Security Researcher / Freelance",
            period: "Dec 2020 — Present",
            icon: Shield,
            description: "Since December 2020, I have reported valid vulnerabilities with an 84.6% acceptance rate, earning official acknowledgments from program owners. I ranked in the Top 5 of a private program with a reputation score of 57, reflecting consistent, high-impact submissions and strong validation accuracy."
        },
        {
            company: "BugCrowd",
            role: "Security Researcher / Freelance",
            period: "Dec 2020 — Present",
            icon: Shield,
            description: "On Bugcrowd, I have reported 44 vulnerabilities across 11 programs with a 95.65% submission accuracy, accumulating 103 total points. My findings include 5 P1-critical vulnerabilities that posed immediate risk to over 500K user accounts, identified through structured reconnaissance and attack surface analysis."
        },
        {
            company: "HackTheBox",
            role: "Binary Member",
            period: "Nov 2024 — Apr 2026",
            icon: Server,
            description: "As a Member of the SRM Hack The Box Club since November 2024, I participate in CTF competitions and web exploitation labs, continuously refining offensive security skills and publishing technical write-ups as part of knowledge-sharing initiatives."
        }
    ];

    const education = [
        {
            company: "SRM Institute of Science and Technology",
            role: "B.Tech CSE — Cyber Security",
            period: "Jun 2023 — May 2027",
            icon: GraduationCap,
            description: "Kattankulathur. CGPA: 8.00/10 (5th Semester)."
        },
        {
            company: "NSN Matriculation Higher Secondary School",
            role: "Computer Science",
            period: "Jun 2009 — May 2023",
            icon: GraduationCap,
            description: "Chrompet. Grade XII — 84.67%"
        }
    ];

    return (
        <section id="about" className="py-8 md:py-20 relative">
            <div className="bokeh-orb bokeh-orb-2 -top-10 -right-20"></div>
            <div className="bokeh-orb bokeh-orb-3 bottom-20 -left-28"></div>
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="mb-10"
                >
                    <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-charcoal mb-6 tracking-tight">
                        About
                    </h2>
                    <div className="max-w-3xl space-y-4">
                        <p className="text-brand-charcoal leading-relaxed">
                            I am a <span className="font-semibold">web penetration tester</span> and <span className="font-semibold">security researcher</span> with hands-on experience in identifying real-world vulnerabilities across modern web applications.
                        </p>
                        <p className="text-brand-muted text-[15px] leading-relaxed">
                            My expertise includes discovering OWASP Top 10 vulnerabilities, analyzing authentication mechanisms, and uncovering complex business logic flaws that automated tools often miss.
                        </p>
                        <p className="text-brand-muted text-[15px] leading-relaxed">
                            Over the past four years, I have responsibly disclosed security issues to organizations worldwide, helping them strengthen their security posture. My approach combines structured reconnaissance, manual testing to deliver high-impact findings.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 text-sm">
                        <div>
                            <span className="text-2xl font-bold text-brand-charcoal">4+</span>
                            <span className="text-brand-muted ml-2">years experience</span>
                        </div>
                        <div className="w-px h-5 bg-brand-border"></div>
                        <div>
                            <span className="text-2xl font-bold text-brand-charcoal">50+</span>
                            <span className="text-brand-muted ml-2">organizations secured</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    id="experience"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="mb-6 scroll-mt-24"
                >
                    <h3 className="font-display text-2xl font-bold text-brand-charcoal tracking-tight">Experience</h3>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
                    {experiences.map((exp, index) => (
                        <ExperienceCard key={index} {...exp} delay={index * 0.08} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="mb-6"
                >
                    <h3 className="font-display text-2xl font-bold text-brand-charcoal tracking-tight">Education</h3>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {education.map((edu, index) => (
                        <ExperienceCard key={index} {...edu} delay={index * 0.08} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
