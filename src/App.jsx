import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Testimonials from './components/Testimonials';
import Publications from './components/Publications';
import Contact from './components/Contact';

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="h-screen w-full bg-brand-bg flex flex-col items-center justify-center relative overflow-hidden">
                <div className="bokeh-orb bokeh-orb-1 -top-20 -right-32"></div>
                <div className="bokeh-orb bokeh-orb-2 bottom-10 -left-24"></div>
                <div className="relative z-10 text-center">
                    <div className="font-display text-6xl font-extrabold text-brand-charcoal tracking-tighter leading-none">
                        JI
                        <span className="inline-block w-2.5 h-2.5 bg-brand-accent rounded-full ml-0.5 align-baseline animate-pulse"></span>
                    </div>
                    <div className="w-14 h-px bg-brand-border mx-auto mt-4"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-brand-bg min-h-screen text-brand-charcoal overflow-x-hidden max-w-[100vw]">
            <Navbar />
            <Hero />
            <About />
            <Projects />
            <Certifications />
            <Achievements />
            <Testimonials />
            <Publications />
            <Contact />
        </div>
    );
}

export default App;
