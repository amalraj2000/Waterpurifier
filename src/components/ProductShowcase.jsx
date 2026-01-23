import React from 'react';

const ProductShowcase = () => {
    return (
        <section id="products" className="section bg-gradient-to-b from-[#0a1929] to-[#0d1f35]">
            <div className="container">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Product Image */}
                    <div className="flex-1 relative group">
                        <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-[100px] group-hover:bg-cyan-500/30 transition-all duration-700"></div>
                        <div className="relative z-10 w-full max-w-md mx-auto aspect-[3/4] bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 flex items-center justify-center transform hover:scale-105 transition-transform duration-500">
                            {/* Replace with actual product image */}
                            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1585732446704-51c3d82dbf06?q=80&w=1000&auto=format&fit=crop')] bg-contain bg-center bg-no-repeat drop-shadow-2xl"></div>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="flex-1 space-y-8">
                        <div>
                            <h3 className="text-cyan-400 font-bold tracking-widest uppercase mb-2">Flagship Model</h3>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">PureFlow Series X</h2>
                            <p className="text-gray-300 text-lg leading-relaxed">
                                The most advanced home water purification system ever built.
                                Combining sleek aesthetics with hospital-grade filtration technology.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            {[
                                { label: "Filtration", value: "7-Stage" },
                                { label: "Capacity", value: "12L/Hour" },
                                { label: "Tank Size", value: "8 Liters" },
                                { label: "Power", value: "Energy Star" }
                            ].map((spec, idx) => (
                                <div key={idx} className="border-l-2 border-cyan-500/30 pl-4">
                                    <p className="text-gray-400 text-sm mb-1">{spec.label}</p>
                                    <p className="text-xl font-bold text-white">{spec.value}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center gap-6 pt-6">
                            <span className="text-3xl font-bold text-white">$499</span>
                            <button className="btn btn-primary px-8">Order Now</button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
