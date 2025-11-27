import React, { useEffect, useRef } from 'react';
import { motion, useInView, useSpring, useMotionValue } from 'framer-motion';

const StatItem = ({ value, label, suffix = "" }) => {
    const ref = useRef(null);
    const spanRef = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { stiffness: 50, damping: 20 });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, value, motionValue]);

    useEffect(() => {
        return springValue.on("change", (latest) => {
            if (spanRef.current) {
                spanRef.current.textContent = Math.floor(latest).toLocaleString();
            }
        });
    }, [springValue]);

    return (
        <div ref={ref} className="text-center">
            <div className="text-5xl md:text-7xl font-serif font-bold text-white mb-2">
                <span ref={spanRef} className="inline-block">
                    0
                </span>
                <span className="text-accent">{suffix}</span>
            </div>
            <p className="text-sm md:text-base text-gray-400 uppercase tracking-widest font-medium">
                {label}
            </p>
        </div>
    );
};

const Stats = () => {
    const stats = [
        { value: 50000, label: "Active Followers", suffix: "+" },
        { value: 1200, label: "Success Stories", suffix: "" },
        { value: 15, label: "Years Experience", suffix: "+" },
        { value: 100, label: "Corporate Partners", suffix: "+" },
    ];

    return (
        <section className="py-24 bg-primary border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-6">
                    {stats.map((stat, index) => (
                        <StatItem key={index} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
