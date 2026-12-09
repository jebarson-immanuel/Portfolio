import React from 'react';
import profilePic from '../../assests/jebarsonpfp.jpeg';

const companyNames = [
    'Accenture', 'APNIC', 'Asus', 'AU Dept of Health', 'Avalara', 'Blackberry', 'Bosch',
    'Bournemouth Uni', 'Ebay', 'Elsevier', 'Ericsson', 'Google', 'Groww', 'iFixit',
    'John Deere', 'Mediatek', 'Nokia', 'Oracle', 'Philips', 'Recorded Future',
    'SAP', 'Siemens', 'Trend Micro', 'UNESCO', 'United Nations', 'Vrije Universiteit',
    'Yesware', 'Zyte',
];

const row1 = companyNames.slice(0, 10);
const row2 = companyNames.slice(10, 20);
const row3 = companyNames.slice(20, 28);

const MarqueeRow = ({ names, direction = 'left', speed = 25 }) => {
    const items = [...names, ...names];
    return (
        <div className="overflow-hidden" style={{
            maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
        }}>
            <div
                className="flex items-center w-max gap-2 py-1"
                style={{ animation: `marquee-${direction} ${speed}s linear infinite` }}
            >
                {items.map((name, i) => (
                    <div key={`${name}-${i}`} className="px-3 py-1.5 bg-brand-card rounded-full whitespace-nowrap flex-shrink-0 shadow-card">
                        <span className="text-brand-charcoal text-xs font-medium">{name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Hero = () => {
    return (
        <section className="min-h-[90vh] flex items-center relative pt-16">
            <div className="bokeh-orb bokeh-orb-1 -top-20 -right-32 md:right-10"></div>
            <div className="bokeh-orb bokeh-orb-2 top-1/2 -left-40 md:-left-20"></div>
            <div className="px-5 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full py-12 md:py-20 relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16 mb-12 md:mb-16">
                    <div className="flex-1 min-w-0">
                        <h1
                            className="font-display text-[2rem] sm:text-5xl md:text-[3.5rem] font-extrabold text-brand-charcoal mb-5 tracking-tight leading-[1.1] animate-fade-up"
                            style={{ animationDelay: '0.1s' }}
                        >
                            Hey, I'm Jebarson.<br />
                            <span className="text-brand-muted">I find vulnerabilities.</span>
                        </h1>

                        <p
                            className="text-brand-muted text-base sm:text-lg mb-8 max-w-lg animate-fade-up leading-relaxed"
                            style={{ animationDelay: '0.2s' }}
                        >
                            Web penetration tester and security researcher specializing in vulnerability assessment and responsible disclosure.
                        </p>

                        <div
                            className="flex flex-wrap gap-3 mb-8 animate-fade-up"
                            style={{ animationDelay: '0.25s' }}
                        >
                            <a
                                href="#contact"
                                className="px-6 py-2.5 bg-brand-charcoal text-white text-sm font-medium rounded-full hover:bg-brand-charcoal/85 transition-all duration-200"
                            >
                                Get in Touch
                            </a>
                            <a
                                href="#about"
                                className="px-6 py-2.5 bg-brand-card text-brand-charcoal text-sm font-medium rounded-full hover:shadow-card-hover transition-all duration-200 shadow-card"
                            >
                                Explore
                            </a>
                        </div>

                        <div
                            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm animate-fade-up"
                            style={{ animationDelay: '0.3s' }}
                        >
                            <div>
                                <span className="font-bold text-brand-charcoal">44</span>
                                <span className="text-brand-muted ml-1">Vulnerabilities</span>
                            </div>
                            <div className="w-px h-4 bg-brand-border hidden sm:block"></div>
                            <div>
                                <span className="font-bold text-brand-charcoal">50+</span>
                                <span className="text-brand-muted ml-1">Organizations</span>
                            </div>
                            <div className="w-px h-4 bg-brand-border hidden sm:block"></div>
                            <div>
                                <span className="font-bold text-brand-charcoal">84.6%</span>
                                <span className="text-brand-muted ml-1">Acceptance</span>
                            </div>
                        </div>
                    </div>

                    <div
                        className="flex-shrink-0 animate-fade-up lg:mr-4 mt-10 lg:mt-0"
                        style={{ animationDelay: '0.15s' }}
                    >
                        <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden ring-4 ring-brand-card shadow-card-hover mx-auto lg:mx-0">
                            <img
                                src={profilePic}
                                alt="Jebarson Immanuel"
                                className="w-full h-full object-cover object-top"
                            />
                        </div>
                    </div>
                </div>

                <div
                    className="animate-fade-up space-y-2"
                    style={{ animationDelay: '0.35s' }}
                >
                    <p className="text-xs text-brand-muted font-medium uppercase tracking-wider mb-3">Trusted by industry leaders</p>
                    <MarqueeRow names={row1} direction="left" speed={28} />
                    <MarqueeRow names={row2} direction="right" speed={32} />
                    <div className="hidden sm:block">
                        <MarqueeRow names={row3} direction="left" speed={24} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
