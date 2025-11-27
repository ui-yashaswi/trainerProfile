import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Linkedin, Twitter, Youtube, ArrowUp } from 'lucide-react';

const MagneticLink = ({ children, href }) => {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const x = clientX - (left + width / 2);
        const y = clientY - (top + height / 2);
        setPosition({ x: x * 0.8, y: y * 0.8 });
    };

    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 });
    };

    const { x, y } = position;

    return (
        <motion.a
            ref={ref}
            href={href}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ x, y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            className="relative flex items-center justify-center w-12 h-12 rounded-full border border-white/20 text-white hover:bg-white hover:text-primary transition-colors duration-300"
        >
            {children}
        </motion.a>
    );
};

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="relative h-[800px] md:h-[600px]" style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}>
            <div className="fixed bottom-0 left-0 w-full h-[800px] md:h-[600px]">
                <footer className="bg-primary pt-24 pb-12 px-6 border-t border-white/5 h-full flex flex-col justify-end">
                    <div className="max-w-7xl mx-auto w-full">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
                            <div className="max-w-md">
                                <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">
                                    Let's Work <br />
                                    <span className="text-accent">Together</span>
                                </h2>
                                <p className="text-gray-400 text-lg mb-8">
                                    Ready to take your business to the next level? Join our community of high-achievers today.
                                </p>
                                <button className="px-8 py-4 bg-accent text-primary font-bold rounded-full hover:bg-white transition-colors">
                                    Schedule a Consultation
                                </button>
                            </div>

                            <div className="flex flex-col gap-8">
                                <div className="flex gap-4">
                                    <MagneticLink href="#"><Instagram className="w-5 h-5" /></MagneticLink>
                                    <MagneticLink href="#"><Linkedin className="w-5 h-5" /></MagneticLink>
                                    <MagneticLink href="#"><Twitter className="w-5 h-5" /></MagneticLink>
                                    <MagneticLink href="#"><Youtube className="w-5 h-5" /></MagneticLink>
                                </div>

                                <div className="grid grid-cols-2 gap-8 text-gray-400">
                                    <div>
                                        <h4 className="text-white font-bold mb-4">Navigation</h4>
                                        <ul className="space-y-2">
                                            <li><a href="#" className="hover:text-accent transition-colors">Home</a></li>
                                            <li><a href="#products" className="hover:text-accent transition-colors">Products</a></li>
                                            <li><a href="#stories" className="hover:text-accent transition-colors">Success Stories</a></li>
                                            <li><a href="#events" className="hover:text-accent transition-colors">Events</a></li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold mb-4">Legal</h4>
                                        <ul className="space-y-2">
                                            <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
                                            <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
                            <p className="text-gray-500 text-sm mb-4 md:mb-0">
                                © 2024 Business Coach. All rights reserved.
                            </p>

                            <button
                                onClick={scrollToTop}
                                className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                            >
                                Back to Top <ArrowUp className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default Footer;
