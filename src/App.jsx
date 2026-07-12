import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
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
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="h-screen w-full bg-black flex flex-col items-center justify-center font-mono text-cyber-green">
                <div className="w-64 h-1 bg-gray-900 rounded overflow-hidden">
                    <div className="h-full bg-cyber-green animate-[progress_2s_ease-in-out_forwards]" style={{ width: '100%' }}></div>
                </div>
                <p className="mt-4 animate-pulse tracking-widest text-sm">LOADING...</p>
            </div>
        );
    }

    return (
        <div className="bg-black min-h-screen text-white selection:bg-cyber-green/30 selection:text-white overflow-x-hidden max-w-[100vw] dot-pattern">
            <div className="sweep-glow sweep-1" aria-hidden="true"></div>
            <div className="sweep-glow sweep-2" aria-hidden="true"></div>
            <div className="sweep-glow sweep-3" aria-hidden="true"></div>
            <div className="sweep-glow sweep-4" aria-hidden="true"></div>
            <div className="sweep-glow sweep-5" aria-hidden="true"></div>
            <Navbar />
            <Hero />
            <About />
            <Certifications />
            <Achievements />
            <Testimonials />
            <Publications />
            <Contact />
        </div>
    );
}

export default App;
