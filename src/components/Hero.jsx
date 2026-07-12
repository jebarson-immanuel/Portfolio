import React from 'react';

const companyNames = [
    'Accenture', 'APNIC', 'Asus', 'AU Dept of Health', 'Avalara', 'Blackberry', 'Bosch',
    'Bournemouth Uni', 'Ebay', 'Elsevier', 'Ericsson', 'Google', 'Groww', 'iFixit',
    'John Deere', 'Mediatek', 'Nokia', 'Oracle', 'Philips', 'Recorded Future',
    'SAP', 'Siemens', 'Trend Micro', 'UNESCO', 'United Nations', 'Vrije Universiteit',
    'Yesware', 'Zyte',
];

const row1 = companyNames.slice(0, 7);
const row2 = companyNames.slice(7, 14);
const row3 = companyNames.slice(14, 21);
const row4 = companyNames.slice(21, 28);

const MarqueeRow = ({ names, direction = 'left', speed = 22, small = false }) => {
    const pillClass = small
        ? 'px-3 py-1.5 mx-1 border border-white/[0.08] rounded-lg bg-white/[0.02] whitespace-nowrap flex-shrink-0'
        : 'px-4 py-2 mx-1.5 border border-white/[0.08] rounded-xl bg-white/[0.02] whitespace-nowrap flex-shrink-0';
    const textClass = small
        ? 'text-white/60 text-[10px] font-medium'
        : 'text-white/65 text-xs font-medium tracking-wide';

    const items = [...names, ...names];

    return (
        <div className="overflow-hidden mb-2" style={{
            maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}>
            <div
                className="flex items-center w-max"
                style={{
                    animation: `marquee-${direction} ${speed}s linear infinite`,
                }}
            >
                {items.map((name, i) => (
                    <div key={`${name}-${i}`} className={pillClass}>
                        <span className={textClass}>{name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Hero = () => {
    return (
        <section className="min-h-[90vh] flex items-center relative overflow-hidden">
            <div className="absolute inset-0 dot-pattern-fade pointer-events-none"></div>

            <div className="z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full py-20">
                <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12">
                    <div className="flex-1 min-w-0">
                        <h1
                            className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tight leading-[0.95] animate-fade-up"
                            style={{ animationDelay: '0.2s' }}
                        >
                            <span className="text-cyber-green">JEBARSON</span><br />IMMANUEL
                        </h1>

                        <p
                            className="text-gray-400 text-lg md:text-xl mb-8 max-w-xl animate-fade-up"
                            style={{ animationDelay: '0.4s' }}
                        >
                            Web Penetration Tester & Security Researcher
                        </p>

                        <div
                            className="flex gap-2 sm:gap-3 mb-10 flex-wrap animate-fade-up"
                            style={{ animationDelay: '0.5s' }}
                        >
                            {['OWASP Top 10', 'Bug Bounty', 'Pentesting', 'Security Audit'].map((tag) => (
                                <span
                                    key={tag}
                                    className="bg-cyber-green/5 text-cyber-green px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-cyber-green/15"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div
                            className="flex gap-4 sm:gap-6 mb-10 flex-wrap animate-fade-up"
                            style={{ animationDelay: '0.6s' }}
                        >
                            <div className="min-w-[140px]">
                                <div className="bg-white/[0.03] border border-white/[0.06] px-5 py-4 rounded-xl hover:border-cyber-green/20 transition-colors duration-300">
                                    <p className="text-gray-500 text-[10px] tracking-widest uppercase mb-2 font-mono">HackerOne</p>
                                    <p className="text-white text-sm font-semibold">84.6%</p>
                                    <p className="text-cyber-green text-xs mt-1">Acceptance Rate</p>
                                </div>
                            </div>
                            <div className="min-w-[140px]">
                                <div className="bg-white/[0.03] border border-white/[0.06] px-5 py-4 rounded-xl hover:border-cyber-green/20 transition-colors duration-300">
                                    <p className="text-gray-500 text-[10px] tracking-widest uppercase mb-2 font-mono">Bugcrowd</p>
                                    <p className="text-white text-sm font-semibold">44 Vulns Reported</p>
                                    <p className="text-cyber-green text-xs mt-1">5 P1 Critical</p>
                                </div>
                            </div>
                            <div className="min-w-[140px]">
                                <div className="bg-white/[0.03] border border-white/[0.06] px-5 py-4 rounded-xl hover:border-cyber-green/20 transition-colors duration-300">
                                    <p className="text-gray-500 text-[10px] tracking-widest uppercase mb-2 font-mono">Impact</p>
                                    <p className="text-white text-sm font-semibold">50+ Orgs</p>
                                    <p className="text-cyber-green text-xs mt-1">4+ years</p>
                                </div>
                            </div>
                        </div>

                        <div
                            className="flex gap-4 animate-fade-up"
                            style={{ animationDelay: '0.8s' }}
                        >
                            <a
                                href="#contact"
                                className="px-8 py-3 bg-cyber-green text-black font-semibold hover:bg-cyber-green/90 transition-all duration-300 rounded-lg"
                            >
                                Get in touch
                            </a>
                            <a
                                href="#about"
                                className="px-8 py-3 bg-transparent text-gray-300 font-medium border border-white/10 hover:border-cyber-green/30 hover:text-white transition-all duration-300 rounded-lg"
                            >
                                Explore
                            </a>
                        </div>
                    </div>

                    <div
                        className="w-full lg:w-[380px] xl:w-[420px] flex-shrink-0 mt-14 lg:mt-0 animate-fade-up"
                        style={{ animationDelay: '1s' }}
                    >
                        <p className="text-center text-[10px] tracking-[0.2em] text-gray-500 font-mono uppercase mb-3">
                            Trusted by industry leaders
                        </p>
                        <div className="hidden lg:block">
                            <MarqueeRow names={row1} direction="left" speed={22} />
                            <MarqueeRow names={row2} direction="right" speed={26} />
                            <MarqueeRow names={row3} direction="left" speed={20} />
                            <MarqueeRow names={row4} direction="right" speed={24} />
                        </div>
                        <div className="block lg:hidden">
                            <MarqueeRow names={row1} direction="left" speed={18} small />
                            <MarqueeRow names={row2} direction="right" speed={20} small />
                            <MarqueeRow names={row3} direction="left" speed={16} small />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
