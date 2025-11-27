import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Video, Users, Trophy } from 'lucide-react';

const products = [
    {
        id: 1,
        title: "Business Mastery 101",
        category: "Online Course",
        price: "$299",
        icon: <BookOpen className="w-8 h-8" />,
        description: "The foundational course to start your business journey."
    },
    {
        id: 2,
        title: "Executive Coaching",
        category: "1-on-1 Mentorship",
        price: "$999/mo",
        icon: <Users className="w-8 h-8" />,
        description: "Personalized guidance to scale your operations."
    },
    {
        id: 3,
        title: "Leadership Summit",
        category: "Live Event",
        price: "$499",
        icon: <Video className="w-8 h-8" />,
        description: "Join industry leaders for a weekend of growth."
    },
    {
        id: 4,
        title: "The Strategy Playbook",
        category: "E-Book",
        price: "$49",
        icon: <Trophy className="w-8 h-8" />,
        description: "A comprehensive guide to strategic planning."
    }
];

const Products = () => {
    return (
        <section id="products" className="py-24 px-6 bg-primary">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
                        Signature <span className="text-accent">Programs</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Curated resources designed to accelerate your professional growth.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10, transition: { duration: 0.3 } }}
                            className="group relative p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10 transition-all duration-300 cursor-pointer"
                        >
                            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1">
                                <ArrowUpRight className="text-accent w-6 h-6" />
                            </div>

                            <motion.div
                                className="mb-6 text-accent p-3 bg-accent/10 rounded-xl w-fit group-hover:bg-accent group-hover:text-primary transition-colors duration-300"
                                whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
                            >
                                {product.icon}
                            </motion.div>

                            <div className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider group-hover:text-accent/80 transition-colors">
                                {product.category}
                            </div>

                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                                {product.title}
                            </h3>

                            <p className="text-sm text-gray-400 mb-6 leading-relaxed group-hover:text-gray-300 transition-colors">
                                {product.description}
                            </p>

                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5 group-hover:border-white/20 transition-colors">
                                <span className="text-lg font-semibold text-white group-hover:text-accent transition-colors">
                                    {product.price}
                                </span>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="text-sm font-medium text-white hover:text-accent transition-colors flex items-center gap-1"
                                >
                                    Learn More <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;
