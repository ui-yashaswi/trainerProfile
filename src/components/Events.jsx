import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import AnimatedButton from './AnimatedButton';

const events = [
    {
        id: 1,
        title: "Global Leadership Summit",
        date: "Oct 15, 2024",
        location: "New York, NY",
        type: "In-Person"
    },
    {
        id: 2,
        title: "Strategic Planning Masterclass",
        date: "Nov 05, 2024",
        location: "Online via Zoom",
        type: "Virtual"
    },
    {
        id: 3,
        title: "Business Scaling Workshop",
        date: "Dec 10, 2024",
        location: "London, UK",
        type: "In-Person"
    }
];

const Events = () => {
    return (
        <section id="events" className="py-24 px-6 bg-secondary text-primary">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
                            Upcoming <span className="text-accent">Events</span>
                        </h2>
                        <p className="text-gray-600 max-w-md">
                            Join us for immersive learning experiences and networking opportunities.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    className="flex flex-col gap-4"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.3
                            }
                        }
                    }}
                >
                    {events.map((event, index) => (
                        <motion.div
                            key={event.id}
                            variants={{
                                hidden: { opacity: 0, y: 20, x: -20 },
                                visible: { opacity: 1, y: 0, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
                            }}
                            className="group flex flex-col md:flex-row items-center justify-between p-8 bg-white border border-gray-200 rounded-2xl hover:shadow-xl hover:border-accent/50 transition-all duration-300"
                        >
                            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 w-full md:w-auto mb-6 md:mb-0">
                                <div className="flex flex-col items-center justify-center w-16 h-16 bg-primary text-white rounded-xl">
                                    <span className="text-xs font-bold uppercase">{event.date.split(' ')[0]}</span>
                                    <span className="text-xl font-bold">{event.date.split(' ')[1].replace(',', '')}</span>
                                </div>

                                <div>
                                    <div className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-md mb-2">
                                        {event.type}
                                    </div>
                                    <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                                        {event.title}
                                    </h3>
                                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {event.date}</span>
                                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {event.location}</span>
                                    </div>
                                </div>
                            </div>

                            <AnimatedButton variant="primary" className="w-full md:w-auto">
                                Register Now <ArrowRight className="w-4 h-4" />
                            </AnimatedButton>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Events;
