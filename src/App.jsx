import { useState, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ImageData } from './data/data';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AboutUs from './pages/AboutUs';
import Contact from './components/Contact';

function App() {
    const container = useRef();

    useGSAP(
        () => {
            const navLogo = document.querySelector('.nav-logo');
            const introLogo = document.querySelector('.intro-logo');
            const overlay = document.querySelector('.intro-overlay');

            if (navLogo && introLogo && overlay) {
                setTimeout(() => {
                    const navRect = navLogo.getBoundingClientRect();
                    const introRect = introLogo.getBoundingClientRect();

                    const xDiff = navRect.left - introRect.left;
                    const yDiff = navRect.top - introRect.top;

                    const scale = navRect.width / introRect.width;

                    const tl = gsap.timeline({
                        defaults: { ease: 'power3.inOut', duration: 1.2 },
                    });

                    tl.to(introLogo, {
                        x: xDiff,
                        y: yDiff,
                        scale: scale,
                        transformOrigin: 'top left',
                    })
                        .to(
                            introLogo,
                            {
                                x:
                                    navRect.left +
                                    navRect.width / 2 -
                                    (introRect.left + introRect.width / 2),
                                y:
                                    navRect.top +
                                    navRect.height / 2 -
                                    (introRect.top + introRect.height / 2),
                                scale: scale,
                                ease: 'power4.inOut',
                                delay: 0.5,
                                overwrite: 'auto',
                            },
                            0.5
                        ) // absolute time start
                        .to(overlay, {
                            opacity: 0,
                            duration: 0.5,
                            pointerEvents: 'none',
                            onComplete: () => {
                                // Ensure nav logo is visible
                                gsap.set(navLogo, {
                                    opacity: 1,
                                    clearProps: 'all',
                                });
                                // Cleanup intro
                                gsap.set(overlay, { display: 'none' });
                            },
                        })
                        .fromTo(
                            '.antialiased > *:not(.intro-overlay)',
                            { opacity: 0 },
                            {
                                opacity: 1,
                                duration: 0.5,
                                clearProps: 'opacity',
                            },
                            '-=0.5'
                        );
                }, 100);
            }
        },
        { scope: container }
    );

    return (
        <div ref={container}>
            <Router>
                {/* Intro Overlay */}
                <div className="intro-overlay fixed inset-0 bg-white z-[60] flex items-center justify-center">
                    <img
                        src={ImageData.LogoData}
                        alt="Intro Logo"
                        className="intro-logo w-48 h-auto object-contain" // Initial large size
                    />
                </div>

                <div className="antialiased">
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<AboutUs />} />
                    </Routes>
                    <Contact />
                </div>
            </Router>
        </div>
    );
}

export default App;
