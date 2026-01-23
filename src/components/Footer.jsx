import React from 'react';

const Footer = () => {
    return (
        <footer id="contact" className="bg-[#050f1a] pt-20 pb-10 border-t border-white/5">
            <div className="container">
                <div className="grid md:grid-cols-4 gap-12 mb-16">

                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm">P</div>
                            <span className="text-xl font-bold text-white">PureFlow</span>
                        </div>
                        <p className="text-gray-400 max-w-sm mb-6">
                            Revolutionizing the way you drink water. Sustainable, smart, and pure technology for the modern home.
                        </p>
                        <div className="flex gap-4">
                            {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
                                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-cyan-500 hover:text-white transition-colors">
                                    {social[0]}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'Features', 'Products', 'Support'].map(link => (
                                <li key={link}>
                                    <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Contact</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li>123 Innovation Drive</li>
                            <li>Tech City, TC 90210</li>
                            <li className="pt-2 text-cyan-400">hello@pureflow.com</li>
                            <li>+1 (555) 123-4567</li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© 2024 PureFlow Systems. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
