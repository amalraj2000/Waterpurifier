import React from 'react';

const features = [
    {
        icon: "🌊",
        title: "Reverse Osmosis",
        desc: "Advanced multi-stage filtration removes microscopic contaminants including lead and arsenic."
    },
    {
        icon: "💎",
        title: "Mineral Retention",
        desc: "Smart technology that retains essential minerals like Calcium and Magnesium for healthy water."
    },
    {
        icon: "📱",
        title: "Smart App Control",
        desc: "Monitor filter life, water usage, and quality in real-time from our dedicated mobile app."
    },
    {
        icon: "⚡",
        title: "UV Purification",
        desc: "Final stage UV-C sterilization ensures 99.99% elimination of bacteria and viruses."
    }
];

const Features = () => {
    return (
        <section id="features" className="section bg-[#081220]">
            <div className="container">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold mb-4">Why Choose <span className="text-gradient">PureFlow</span>?</h2>
                    <p className="text-gray-400">Engineered with precision to deliver the healthiest water for your family.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, idx) => (
                        <div key={idx} className="glass-panel p-8 hover:bg-white/5 transition-all duration-300 group cursor-default">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-2xl mb-6 shadow-glow group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
