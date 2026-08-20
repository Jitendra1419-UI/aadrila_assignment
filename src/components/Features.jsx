import React from 'react';
import { features, ImageData } from '../data/data';

const Features = () => {
    return (
        <section className="relative py-20 overflow-hidden lg:h-[95vh]">
            <div className="absolute top-0 left-0">
                <img
                    src={ImageData.CombinedShapeData}
                    alt=""
                    className="w-full h-full object-cover opacity-70"
                />
            </div>
            <div className="absolute top-[17%] right-[30%] opacity-60 ">
                <img src={ImageData.Dots1Data} alt="" className="w-[164px]" />
            </div>
            <div className="absolute bottom-10 right-0 opacity-60 ">
                <img src={ImageData.Dots2Data} alt="" className="w-[311px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto my-2 px-6">
                <div className="text-left mb-10">
                    <p
                        className="block text-lg font-bold bg-clip-text text-transparent w-fit"
                        style={{ backgroundImage: 'var(--bg-gradient)' }}
                    >
                        AI-driven innovation for growth.
                    </p>
                    <h3 className="text-3xl font-bold leading-tight">
                        Industries We Empower
                    </h3>
                </div>

                <div className="mt-[130px] grid md:grid-cols-3 gap-8 justify-items-center">
                    {features.map((item, i) => (
                        <div
                            key={i}
                            className={`p-8 flex flex-col justify-center items-center w-[300px] h-[300px] bg-white rounded-2xl shadow-lg transition duration-300
                                ${i === 0 ? 'md:translate-y-1/2' : ''}
                                ${i === 2 ? 'md:-translate-y-1/2' : ''}
                            `}
                        >
                            <div className="h-12 w-12 rounded-lg mb-6 flex items-center justify-center">
                                <img
                                    src={item.img}
                                    alt="Icon"
                                    className="w-10 h-10"
                                />
                            </div>
                            <h4 className="text-2xl font-semibold">
                                {item.title}
                            </h4>
                            <p className="mt-3 text-gray-600 text-base justify-center text-center">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
