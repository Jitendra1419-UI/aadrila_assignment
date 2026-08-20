import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ImageData } from '../data/data';

const About = () => {
    const container = useRef();

    useGSAP(
        () => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            tl.from('.hero-card', {
                y: 50,
                opacity: 0,
                duration: 1,
                delay: 0.2,
            })
                .from(
                    '.vision-card',
                    {
                        x: -50,
                        opacity: 0,
                        duration: 0.8,
                    },
                    '-=0.4'
                )
                .from(
                    '.mission-card',
                    {
                        x: 50,
                        opacity: 0,
                        duration: 0.8,
                    },
                    '-=0.6'
                );
        },
        { scope: container }
    );

    return (
        <div ref={container}>
            <div className="pt-24 pb-20 relative">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={ImageData.BackgroundImageData}
                        alt="Background"
                        className="w-full h-full object-cover opacity-25"
                    />
                </div>
                <div className="absolute inset-x-0 bottom-0 z-0">
                    <img
                        src={ImageData.RectangleData}
                        alt="Background Bottom"
                        className="w-full object-cover"
                    />
                </div>

                {/* Hero Section */}
                <section className="relative px-6 mt-20 mb-7 z-10">
                    <div className="hero-card bg-white max-w-xl mx-auto text-center shadow-[var(--box-shadow)] rounded-2xl px-10 py-13">
                        <h1 className="text-4xl sm:text-5xl font-semibold text-[#141219] mb-6">
                            About Us
                        </h1>
                        <p
                            className="max-w-2xl font-normal mx-auto text-xl bg-clip-text text-transparent leading-relaxed"
                            style={{ backgroundImage: 'var(--bg-gradient)' }}
                        >
                            Meet the Minds Shaping Document Automation.
                        </p>
                    </div>
                </section>

                {/* Content Section */}
                <section className="relative vision-section z-10">
                    <div className="vision-card bg-white vision-container shadow-[var(--box-shadow)] max-w-5xl">
                        <p className="vision-text vision-text-right">
                            To redefine document management with cutting-edge
                            technology that ensures accuracy, efficiency, and
                            trust.
                        </p>

                        <div className="vision-divider"></div>

                        <div className="vision-right">
                            <h2>
                                Our <br /> Vision
                            </h2>

                            <div className="vision-icon">
                                {/* Replace with SVG/Icon if needed */}
                                <img
                                    src={ImageData.VisionIconData}
                                    alt="Vision Icon"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mission-card bg-white vision-container mission-container shadow-[var(--box-shadow)] max-w-5xl mt-25">
                        <div className="vision-right">
                            <div className="vision-icon">
                                <img
                                    src={ImageData.MissionIconData}
                                    alt="Mission Icon"
                                />
                            </div>
                            <h2>
                                Our <br /> Mission
                            </h2>
                        </div>

                        <div className="vision-divider"></div>

                        <p className="vision-text vision-text-left">
                            To redefine document management with cutting-edge
                            technology that ensures accuracy, efficiency, and
                            trust.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default About;
