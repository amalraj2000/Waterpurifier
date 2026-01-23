import React from 'react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b from-blue-900/20 to-transparent rounded-full blur-3xl opacity-50 translate-x-1/3 -translate-y-1/4"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-3xl"></div>
            </div>

            <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-8 animate-fade-in">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                        <span className="text-cyan-200 text-sm font-medium tracking-wide">NEXT GEN PURIFICATION</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                        Pure Water, <br />
                        <span className="text-gradient">Pure Life.</span>
                    </h1>

                    <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
                        Experience the future of hydration with our AI-powered filtration system.
                        Removing 99.9% of contaminants while retaining essential minerals.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <button className="btn btn-primary">
                            View Products
                        </button>
                        <button className="btn btn-outline flex items-center gap-2">
                            <span>▶</span> Watch Demo
                        </button>
                    </div>

                    <div className="flex items-center gap-8 pt-8 border-t border-white/10">
                        <div>
                            <p className="text-3xl font-bold text-white">99.9%</p>
                            <p className="text-sm text-gray-400">Purity Rate</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">24/7</p>
                            <p className="text-sm text-gray-400">Monitoring</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">10yr</p>
                            <p className="text-sm text-gray-400">Warranty</p>
                        </div>
                    </div>
                </div>

                {/* Right Image/Visual */}
                <div className="relative animate-float delay-100">
                    <div className="relative z-10">
                        {/* Main Product Placeholder */}
                        <div className="w-80 md:w-[450px] aspect-[3/4] mx-auto bg-gradient-to-tr from-gray-800 to-gray-900 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden group">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-80 mix-blend-overlay"></div>
                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-cyan-400 text-sm font-bold mb-1">SERIES X</p>
                                        <p className="text-white text-xl font-bold">Smart Purifier</p>
                                    </div>
                                    <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white">
                                        +
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating Elements (Decorative) */}
                    <div className="absolute top-1/4 -right-8 w-64 p-4 glass-panel z-20 animate-float" style={{ animationDelay: '1s' }}>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                ✓
                            </div>
                            <div>
                                <p className="text-sm font-bold text-white">Water Quality</p>
                                <p className="text-xs text-green-400">Excellent (98%)</p>
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-1/4 -left-8 w-56 p-4 glass-panel z-20 animate-float" style={{ animationDelay: '2s' }}>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                                💧
                            </div>
                            <div>
                                <p className="text-sm font-bold text-white">pH Level</p>
                                <p className="text-xs text-blue-400">Balanced (7.4)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
