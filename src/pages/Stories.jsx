import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const stories = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "CEO, TechFlow",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=500",
        fullStory: "Before joining the coaching program, TechFlow was struggling to scale. We had a great product but lacked the strategic vision to penetrate the enterprise market. Through the executive coaching sessions, I learned how to restructure our sales operations and build a high-performance leadership team. Within 6 months, we doubled our revenue and secured our first Fortune 500 client.",
        outcome: "200% Revenue Growth"
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "Founder, StartUp X",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=500",
        fullStory: "As a first-time founder, I was overwhelmed by the chaos of early-stage growth. The mentorship provided me with a clear roadmap and the confidence to make difficult decisions. We successfully navigated our Series A funding round and have since expanded our team by 3x. The network I gained through this community has been invaluable.",
        outcome: "Series A Funded"
    },
    {
        id: 3,
        name: "Elena Rodriguez",
        role: "Director, Creative Co.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=500",
        fullStory: "Our agency was facing high turnover and low morale. The leadership workshops helped us redefine our company culture and implement effective communication strategies. Today, we have a thriving, engaged team and have been recognized as a 'Best Place to Work' in our industry.",
        outcome: "Award-Winning Culture"
    }
];

const Stories = () => {
    return (
        <section className="pt-32 pb-24 px-6 bg-primary min-h-screen">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
                        Success <span className="text-accent">Stories</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        In-depth looks at how our clients achieved extraordinary results.
                    </p>
                </motion.div>

                <div className="space-y-24">
                    {stories.map((story, index) => (
                        <motion.div
                            key={story.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7 }}
                            className="flex flex-col md:flex-row gap-10 items-start"
                        >
                            <div className="w-full md:w-1/3 flex-shrink-0">
                                <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
                                    <img
                                        src={story.image}
                                        alt={story.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 to-transparent p-6">
                                        <h3 className="text-xl font-bold text-white">{story.name}</h3>
                                        <p className="text-sm text-accent">{story.role}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="w-full md:w-2/3">
                                <Quote className="w-12 h-12 text-accent/20 mb-6" />
                                <h3 className="text-2xl font-bold text-white mb-4">
                                    {story.outcome}
                                </h3>
                                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                                    {story.fullStory}
                                </p>
                                <div className="h-px w-full bg-white/10" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stories;
