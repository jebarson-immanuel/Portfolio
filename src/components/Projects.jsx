import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, GitBranch } from 'lucide-react';

const codeLines = [
    { text: '# soc_parser_scorer.py', type: 'comment' },
    { text: 'for a in alerts:', type: 'keyword' },
    { text: '    sw = sev_weight(a["level"])', type: 'normal' },
    { text: '    cm = cat_mult(a["groups"])', type: 'normal' },
    { text: '    base = sw * cm', type: 'normal' },
    { text: '    rf, mins = recency_factor(a["ts"], now)', type: 'func' },
    { text: '    alert_score = base * rf', type: 'normal' },
    { text: '    threat_score += alert_score', type: 'accent' },
];

const lineClasses = {
    comment: 'text-white/30',
    keyword: 'text-amber-400',
    func: 'text-sky-300',
    accent: 'text-emerald-300',
    normal: 'text-white/70',
};

const Projects = () => {
    const projects = [
        {
            title: "SOC Risk Dashboard",
            description: "A post-processing layer on Wazuh that ranks endpoints by cumulative threat risk instead of triaging individual alerts. The Python engine computes weighted per-endpoint scores from severity, alert category, recency decay, compliance weights, and MITRE ATT&CK tactic weights.",
            tech: ["Python", "Wazuh", "Chart.js", "HTML/CSS/JS"],
            link: "https://github.com/jebarson-immanuel/SOC-Risk-Dashboard",
            status: "Active",
        },
    ];

    return (
        <section id="projects" className="py-12 md:py-20 relative overflow-hidden">
            <div className="bokeh-orb bokeh-orb-1 top-10 -left-32" style={{opacity: 0.12}}></div>
            <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="mb-10"
                >
                    <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-charcoal tracking-tight">
                        Projects
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08, duration: 0.4 }}
                            className="group"
                        >
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-brand-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col h-full"
                            >
                                <div className="h-44 overflow-hidden bg-brand-charcoal relative">
                                    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/[0.06]">
                                        <span className="w-2 h-2 rounded-full bg-red-400/70"></span>
                                        <span className="w-2 h-2 rounded-full bg-amber-400/70"></span>
                                        <span className="w-2 h-2 rounded-full bg-emerald-400/70"></span>
                                        <span className="ml-2 text-[9px] text-white/20 font-mono">soc_parser_scorer.py</span>
                                    </div>
                                    <div className="px-3 py-2 font-mono text-[10px] leading-[1.6] overflow-hidden">
                                        {codeLines.map((line, i) => (
                                            <div key={i} className={`${lineClasses[line.type]} whitespace-pre`}>
                                                {line.text}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="absolute top-2 right-2 bg-brand-card px-3 py-1 rounded-full text-xs font-medium text-brand-muted shadow-card flex items-center gap-1.5">
                                        <GitBranch size={10} />
                                        GitHub
                                    </div>
                                </div>

                                <div className="p-5 flex flex-col flex-1">
                                    <h3 className="text-base font-bold text-brand-charcoal mb-2">{project.title}</h3>
                                    <p className="text-brand-muted text-sm mb-4 line-clamp-3 flex-1 leading-relaxed">{project.description}</p>
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {project.tech.map((t) => (
                                            <span key={t} className="text-xs bg-brand-bg text-brand-muted px-2.5 py-1 rounded-full font-medium">{t}</span>
                                        ))}
                                    </div>
                                    <span className="inline-flex items-center text-amber-700 text-sm font-semibold gap-1.5 hover:gap-3 transition-all duration-200">
                                        View project <ArrowRight size={14} />
                                    </span>
                                </div>
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
