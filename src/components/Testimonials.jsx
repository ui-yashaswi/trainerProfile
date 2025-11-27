import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: "James Wilson",
        role: "Marketing Director",
        content: "The insights I gained were transformative. My approach to leadership has completely shifted for the better.",
        rating: 5
    },
    {
        id: 2,
        name: "Anita Patel",
        role: "Small Business Owner",
        content: "I was stuck in a rut, but the coaching sessions gave me the clarity and confidence to pivot successfully.",
        rating: 5
    },
    {
        id: 3,
        name: "Robert Fox",
        role: "VP of Sales",
        content: "Practical, actionable, and results-driven. This isn't just theory; it's a blueprint for success.",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section className="py-24 px-6 bg-primary border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
                        What They <span className="text-accent">Say</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative rounded-2xl overflow-hidden p-[1px]"
                        >
                            {/* Animated Border */}
                            <div className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#00000000_50%,#c0a062_100%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            {/* Content */}
                            <div className="relative h-full bg-primary/90 backdrop-blur-xl p-8 rounded-2xl border border-white/5 group-hover:border-transparent transition-colors">
                                <div className="text-accent mb-6">
                                    <Quote className="w-10 h-10 opacity-50" />
                                </div>

                                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                                    "{testimonial.content}"
                                </p>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="text-white font-bold">{testimonial.name}</h4>
                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                    </div>
                                    <div className="flex gap-1">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
