import React from 'react';

const Loader = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white transition-opacity duration-500">
            <div className="flex flex-col items-center gap-4">
                <div className="relative flex h-16 w-16">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-16 w-16 bg-primary items-center justify-center text-white text-3xl font-bold">
                        A
                    </span>
                </div>
                <p className="text-slate-500 font-medium animate-pulse">
                    Loading Aadrila...
                </p>
            </div>
        </div>
    );
};

export default Loader;
