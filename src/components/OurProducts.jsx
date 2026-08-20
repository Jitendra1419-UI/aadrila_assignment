import { ImageData } from '../data/data';

const OurProducts = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <img
                src={ImageData.DotsBgData}
                alt=""
                className="absolute top-16 left-0 -z-10 bg-contain w-[311px] opacity-70"
            />
            <img
                src={ImageData.ShapeBgData}
                alt=""
                className="absolute top-20 right-0 -z-10 bg-contain w-auto h-auto opacity-70"
            />
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span
                        className="text-lg font-semibold bg-clip-text text-transparent block mb-2"
                        style={{ backgroundImage: 'var(--bg-gradient)' }}
                    >
                        Features and Benefits
                    </span>
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                        Our Products
                    </h2>
                </div>

                <div>
                    <div
                        id="1"
                        className="grid md:grid-cols-2 gap-16 mb-20 items-center"
                    >
                        <div>
                            <span
                                className="tracking-widest px-5 py-2 rounded-full text-xl font-bold text-white"
                                style={{
                                    backgroundImage: 'var(--bg-gradient)',
                                }}
                            >
                                DocSim
                            </span>
                            <h3 className="text-3xl font-bold text-slate-900 mt-6 mb-4">
                                AI-Powered Document Similarity Engine
                            </h3>
                            <div className="mb-4">
                                <h4 className="text-xl font-bold text-[#696969] mb-2">
                                    Features:
                                </h4>
                                <ul className="space-y-2 text-base font-normal text-[#696969]">
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Detects near-duplicates and tampered
                                        documents.
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Identifies fraudulent patterns across
                                        large repositories.
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Multi-language support for global
                                        adaptability.
                                    </li>
                                </ul>
                            </div>
                            <div className="mb-8">
                                <h4 className="text-xl font-bold text-[#696969] mb-2">
                                    Benefits:
                                </h4>
                                <ul className="space-y-2 text-base font-normal text-[#696969]">
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Save 30% time on manual checks.
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Reduce document fraud by up to 40%.
                                    </li>
                                </ul>
                            </div>
                            <div className="flex flex-row gap-4">
                                <button className="bg-primary text-base text-white font-semibold py-3 px-8 rounded-full transition-all shadow-lg shadow-blue-200">
                                    Learn More
                                </button>
                                <button className="bg-primary text-base text-white font-semibold py-3 px-8 rounded-full transition-all shadow-lg shadow-blue-200">
                                    Schedule a Demo
                                </button>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-blue-100/50 rounded-2xl transform rotate-3 -z-10"></div>
                            <img
                                src={ImageData.DocSim}
                                alt="DocSim Interface"
                                className="w-full"
                            />
                        </div>
                    </div>

                    <div
                        id="2"
                        className="grid md:grid-cols-2 gap-16 items-center mt-45 relative"
                    >
                        <img
                            src={ImageData.ShapeBg3}
                            alt=""
                            className="absolute top-[-27%] left-[-15%] -z-10 opacity-80 pointer-events-none"
                        />
                        <img
                            src={ImageData.DotsBg3}
                            alt=""
                            className="absolute top-[-10%] right-[-5%] -z-10 w-[164px] opacity-80 pointer-events-none"
                        />
                        <div className="order-2 md:order-1 relative">
                            <div className="absolute inset-0 bg-blue-100/50 rounded-2xl transform -rotate-3 -z-10"></div>
                            <img
                                src={ImageData.DocSim}
                                alt="DocPilot Interface"
                                className="w-full"
                            />
                        </div>
                        <div className="order-1 md:order-2">
                            <span
                                className="tracking-widest px-5 py-2 rounded-full text-xl font-bold text-white"
                                style={{
                                    backgroundImage: 'var(--bg-gradient)',
                                }}
                            >
                                DocPilot
                            </span>
                            <h3 className="text-3xl font-bold text-slate-900 mt-6 mb-4">
                                Streamline Document Workflows with Automation
                            </h3>
                            <div className="mb-4">
                                <h4 className="text-xl font-bold text-[#696969] mb-2">
                                    Features:
                                </h4>
                                <ul className="space-y-2 text-base font-normal text-[#696969]">
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Automates document collection, routing,
                                        and task assignments.
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Real-time tracking with advanced
                                        dashboards.
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Seamless integration with enterprise
                                        systems via APIs.
                                    </li>
                                </ul>
                            </div>
                            <div className="mb-8">
                                <h4 className="text-xl font-bold text-[#696969] mb-2">
                                    Benefits:
                                </h4>
                                <ul className="space-y-2 text-base font-normal text-[#696969]">
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Reduce turnaround times by 50%.
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Improve operational efficiency with
                                        minimal manual effort.
                                    </li>
                                </ul>
                            </div>
                            <div className="flex flex-row gap-4">
                                <button className="bg-primary text-base text-white font-semibold py-3 px-8 rounded-full transition-all shadow-lg shadow-blue-200">
                                    Learn More
                                </button>
                                <button className="bg-primary text-base text-white font-semibold py-3 px-8 rounded-full transition-all shadow-lg shadow-blue-200">
                                    Schedule a Demo
                                </button>
                            </div>
                        </div>
                    </div>

                    <div
                        id="3"
                        className="relative grid md:grid-cols-2 gap-16 items-center mt-45"
                    >
                        <img
                            src={ImageData.ShapeBg4}
                            alt=""
                            className="absolute bottom-[-20%] right-[-5%] -z-10 opacity-90 pointer-events-none"
                        />
                        <img
                            src={ImageData.DotsBg4}
                            alt=""
                            className="absolute top-[-10%] left-[14%] -z-10 w-[311px] opacity-80 pointer-events-none"
                        />
                        <div>
                            <span
                                className="tracking-widest px-5 py-2 rounded-full text-xl font-bold text-white"
                                style={{
                                    backgroundImage: 'var(--bg-gradient)',
                                }}
                            >
                                Doxtract
                            </span>
                            <h3 className="text-3xl font-bold text-slate-900 mt-6 mb-4">
                                Extract, Validate, and Process Documents with
                                Ease
                            </h3>
                            <div className="mb-4">
                                <h4 className="text-xl font-bold text-[#696969] mb-2">
                                    Features:
                                </h4>
                                <ul className="space-y-2 text-base font-normal text-[#696969]">
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        OCR and NLP-based data extraction.
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Handles unstructured documents across
                                        industries.
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Validates fields using external data
                                        sources.
                                    </li>
                                </ul>
                            </div>
                            <div className="mb-8">
                                <h4 className="text-xl font-bold text-[#696969] mb-2">
                                    Benefits:
                                </h4>
                                <ul className="space-y-2 text-base font-normal text-[#696969]">
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Process 10,000+ documents in minutes.
                                    </li>
                                    <li className="flex items-start">
                                        <span className="mr-2">•</span>
                                        Achieve 99% data accuracy with AI-driven
                                        validation.
                                    </li>
                                </ul>
                            </div>
                            <div className="flex flex-row gap-4">
                                <button className="bg-primary text-base text-white font-semibold py-3 px-8 rounded-full transition-all shadow-lg shadow-blue-200">
                                    Learn More
                                </button>
                                <button className="bg-primary text-base text-white font-semibold py-3 px-8 rounded-full transition-all shadow-lg shadow-blue-200">
                                    Schedule a Demo
                                </button>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-blue-100/50 rounded-2xl transform rotate-3 -z-10"></div>
                            <img
                                src={ImageData.DocSim}
                                alt="DocExtract Interface"
                                className="w-full"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OurProducts;
