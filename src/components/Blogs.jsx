import React, { useRef, useState, useEffect } from 'react';
import { blogs, ImageData } from '../data/data';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const Blogs = () => {
    const scrollContainerRef = useRef(null);

    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScroll = () => {
        const container = scrollContainerRef.current;
        if (container) {
            const { scrollLeft, scrollWidth, clientWidth } = container;
            setCanScrollLeft(scrollLeft > 0);
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
        }
    };

    useEffect(() => {
        const container = scrollContainerRef.current;
        checkScroll();
        if (container) {
            container.addEventListener('scroll', checkScroll);
            window.addEventListener('resize', checkScroll);
        }
        return () => {
            if (container) {
                container.removeEventListener('scroll', checkScroll);
            }
            window.removeEventListener('resize', checkScroll);
        };
    }, []);

    const scroll = (direction) => {
        const container = scrollContainerRef.current;
        if (container) {
            const cardWidth = container.children[0]?.offsetWidth || 0;
            const gap = 48;
            const scrollAmount = cardWidth + gap;
            const targetScroll =
                container.scrollLeft +
                (direction === 'left' ? -scrollAmount : scrollAmount);
            container.scrollTo({
                left: targetScroll,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section className="py-24 bg-transparent relative overflow-hidden">
            <img
                src={ImageData.Dots5Data}
                alt=""
                className="absolute top-16 left-0 w-[189px] h-auto opacity-50 pointer-events-none"
            />
            <img
                src={ImageData.Dots6Data}
                alt=""
                className="absolute top-[35%] right-10 w-[264px] h-auto opacity-50 pointer-events-none"
            />
            <div className="max-w-7xl mx-auto px-6 relative group">
                <div className="text-center mb-16">
                    <h2 className="text-base mb-4 font-semibold text-slate-900 sm:text-4xl">
                        Blogs
                    </h2>
                    <span
                        className="text-2xl font-light bg-clip-text text-transparent block mb-2"
                        style={{ backgroundImage: 'var(--bg-gradient)' }}
                    >
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. <br /> Lorem Ipsum has been the
                        industry's standard.
                    </span>
                </div>

                {/* blogs cards  */}
                <div
                    ref={scrollContainerRef}
                    className="flex gap-12 px-8 overflow-x-auto snap-x snap-mandatory pb-12 no-scrollbar scroll-smooth"
                >
                    {blogs.map((blog) => (
                        <div
                            key={blog.id}
                            className="min-w-[100%] md:min-w-[calc(50%-1.5rem)] lg:min-w-[calc(33.333%-2rem)] snap-center pt-8"
                        >
                            <div className="card-wrapper h-full">
                                <div className="gradient-bg"></div>

                                <div className="blog-card h-full flex flex-col justify-between">
                                    <div>
                                        <h2>{blog.title}</h2>

                                        <span className="date">
                                            {blog.date}
                                        </span>

                                        <p>{blog.desc}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-4 flex items-center justify-center gap-4">
                    <button
                        onClick={() => scroll('left')}
                        disabled={!canScrollLeft}
                        className={`w-12 h-12 rounded-lg shadow-md border border-gray-100 flex items-center justify-center transition-colors ${
                            canScrollLeft
                                ? 'bg-primary text-white cursor-pointer'
                                : 'bg-primary text-gray-400 cursor-pointer'
                        }`}
                        aria-label="Previous slide"
                    >
                        <ArrowLeft size={24} />
                    </button>

                    <button
                        onClick={() => scroll('right')}
                        disabled={!canScrollRight}
                        className={`w-12 h-12 rounded-lg shadow-md border border-gray-100 flex items-center justify-center transition-colors ${
                            canScrollRight
                                ? 'bg-primary text-white cursor-pointer'
                                : 'bg-primary text-gray-400 cursor-pointer'
                        }`}
                        aria-label="Next slide"
                    >
                        <ArrowRight size={24} />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Blogs;
