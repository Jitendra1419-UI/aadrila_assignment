import React from 'react';

const CTA = () => {
    return (
        <section className="py-20 bg-primary text-white">
            <div className="max-w-5xl mx-auto px-6 text-center">
                <h3 className="text-3xl font-bold">
                    Ready to build smarter with AI?
                </h3>
                <p className="mt-4 text-white/80">
                    Start your free trial today and experience the power of
                    automation.
                </p>

                <div className="mt-8 flex justify-center gap-4">
                    <button className="bg-white text-primary px-6 py-3 rounded-lg">
                        Get Started
                    </button>
                    <button className="border border-white px-6 py-3 rounded-lg">
                        Contact Sales
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTA;
