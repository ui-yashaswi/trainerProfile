import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const stories = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "CEO, TechFlow",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=500",
        quote: "Doubled our revenue in 6 months applying the strategic framework.",
        growth: "+200% Revenue"
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "Founder, StartUp X",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=500",
        quote: "The mentorship provided clarity in a chaotic market landscape.",
        growth: "Series A Funded"
    },
    {
        id: 3,
        name: "Elena Rodriguez",
        role: "Director, Creative Co.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=500",
        quote: "Transformed our team culture and operational efficiency.",
        growth: "3x Team Size"
    }
];

const SuccessStories = () => {
    return (
        <section id="stories" className="py-24 px-6 bg-primary relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
                            Real Results, <br />
                            <span className="text-accent">Real Stories</span>
                        </h2>
                        <p className="text-gray-400 max-w-md">
                            See how visionary leaders are reshaping their industries with our guidance.
                        </p>
                    </motion.div>

                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-2 text-white hover:text-accent transition-colors group"
                    >
                        View All Stories <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {stories.map((story, index) => (
                        <motion.div
                            key={story.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="group relative h-[500px] rounded-2xl overflow-hidden"
                        >
                            <img
                                src={story.image}
                                alt={story.name}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                            <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <div className="inline-block px-3 py-1 bg-accent text-primary text-xs font-bold rounded-full mb-4">
                                    {story.growth}
                                </div>
                                <p className="text-lg text-gray-200 italic mb-6 border-l-2 border-accent pl-4">
                                    "{story.quote}"
                                </p>
                                <div>
                                    <h3 className="text-xl font-bold text-white">{story.name}</h3>
                                    <p className="text-sm text-gray-400">{story.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SuccessStories;
