import { useState, useCallback } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ImageData, teamMembers } from '../data/data';

const TeamSection = () => {
    const [activeIndex, setActiveIndex] = useState(1);

    const nextSlide = useCallback(() => {
        setActiveIndex((prev) =>
            prev === teamMembers.length - 1 ? 0 : prev + 1
        );
    }, []);

    const prevSlide = useCallback(() => {
        setActiveIndex((prev) =>
            prev === 0 ? teamMembers.length - 1 : prev - 1
        );
    }, []);

    const getVisibleMember = (offset) => {
        const index =
            (activeIndex + offset + teamMembers.length) % teamMembers.length;
        return teamMembers[index];
    };

    const activeMember = teamMembers[activeIndex];

    return (
        <section className="py-20 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-blue-50/50 -z-10 blur-3xl"></div>
            <img
                src={ImageData.ShapeBg3}
                alt=""
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/4 -z-10"
            />
            <img
                src={ImageData.Dots8Data}
                alt=""
                className="absolute w-[189px] right-[10%] top-[5%] translate-x-1/3 -z-10"
            />

            <div className="max-w-6xl mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-semibold text-[#141219] mb-3">
                    Meet our team
                </h2>
                <p
                    className="max-w-4xl mx-auto text-2xl bg-clip-text text-transparent mb-12"
                    style={{ backgroundImage: 'var(--bg-gradient)' }}
                >
                    Meet our passionate and talented team, committed to
                    delivering exceptional results, driving innovation, and
                    transforming your vision into reality.
                </p>

                {/* Carousel Controls */}
                <div className="flex justify-center gap-4 mb-10">
                    <button
                        onClick={prevSlide}
                        className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center transition-colors"
                    >
                        <ArrowRight size={20} />
                    </button>
                </div>

                <div className="flex items-center justify-center gap-6 md:gap-12 mb-12 h-40">
                    <div className="w-22 h-22 md:w-30 md:h-30 rounded-full overflow-hidden opacity-50 transition-all duration-300">
                        <img
                            src={getVisibleMember(-1).image}
                            alt={getVisibleMember(-1).name}
                            className="w-full h-full object-cover grayscale"
                        />
                    </div>

                    <div className="w-35 h-35 md:w-45 md:h-45 rounded-full overflow-hidden border-2 border-orange-400 p-0 shadow-xl z-10 transition-all duration-300">
                        <img
                            src={activeMember.image}
                            alt={activeMember.name}
                            className="w-full h-full object-cover rounded-full"
                        />
                    </div>

                    <div className="w-22 h-22 md:w-30 md:h-30 rounded-full overflow-hidden opacity-50 transition-all duration-300">
                        <img
                            src={getVisibleMember(1).image}
                            alt={getVisibleMember(1).name}
                            className="w-full h-full object-cover grayscale"
                        />
                    </div>
                </div>

                <div className="relative max-w-3xl mx-auto">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-16 border-l-transparent border-r-16 border-r-transparent border-b-16 border-b-primary"></div>

                    <div className="bg-primary rounded-2xl p-8 md:p-12 text-white shadow-lg relative">
                        <h3 className="text-4xl font-bold mb-1 uppercase tracking-wide">
                            {activeMember.name}
                        </h3>
                        <p className="text-[#CD6028] font-normal text-2xl mb-6">
                            {activeMember.role}
                        </p>
                        <p className="text-blue-50/90 leading-relaxed font-normal text-base md:text-base">
                            {activeMember.desc}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TeamSection;
