import { ImageData } from '../data/data';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32">
            <div className="absolute inset-0 -z-20">
                <img
                    src={ImageData.BackgroundImageData}
                    alt="Background"
                    className="w-full h-full object-cover z-10"
                />
            </div>
            <div className="absolute bottom-0 left-0 right-0 -z-10">
                <img
                    src={ImageData.RectangleData}
                    alt="Background Shape"
                    className="w-full object-cover"
                />
            </div>
            <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-linear-to-bl from-blue-50 to-transparent opacity-50 blur-3xl rounded-full translate-x-1/3 -translate-y-1/4"></div>
            <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-1/3 bg-blue-100/30 blur-3xl rounded-full -translate-x-1/4 translate-y-1/4"></div>

            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div className="max-w-2xl animate-fade-in-up">
                    <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold leading-tight text-slate-900 tracking-tight">
                        <span
                            className="bg-clip-text text-transparent"
                            style={{ backgroundImage: 'var(--bg-gradient)' }}
                        >
                            AI-Powered
                        </span>
                        <br />
                        Document Automation <br /> & Fraud Detection
                    </h1>
                    <p className="mt-6 text-base text-slate-600 leading-relaxed">
                        Enhance security, accuracy, and efficiency with our{' '}
                        <br />
                        cutting-edge AI solutions for seamless document <br />
                        processing and fraud prevention.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <button className="bg-primary text-white px-10 py-4 rounded-full font-medium transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2 group">
                            Get a Demo
                        </button>
                        <button className="bg-primary text-white px-10 py-4 rounded-full font-medium transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2 group">
                            Explore Solutions
                        </button>
                    </div>
                </div>

                <div className="relative animate-fade-in-up">
                    <div className="relative rounded-2xl ">
                        <img
                            src={ImageData.HeroImageData}
                            alt="Dashboard Interface"
                            className="w-full h-auto object-cover rounded-2xl transform transition-transform duration-700"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
