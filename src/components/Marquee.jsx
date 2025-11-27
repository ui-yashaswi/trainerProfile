import React from 'react';

const brands = [
    "Forbes", "Entrepreneur", "Business Insider", "TechCrunch", "Bloomberg", "Inc.", "Fast Company", "The New York Times"
];

const Marquee = () => {
    return (
        <div className="w-full py-10 bg-primary border-y border-white/5 overflow-hidden">
            <div className="relative w-full flex">
                <div className="flex animate-marquee whitespace-nowrap">
                    {brands.map((brand, index) => (
                        <span key={index} className="mx-8 text-2xl md:text-4xl font-serif text-white/20 font-bold uppercase tracking-widest">
                            {brand}
                        </span>
                    ))}
                    {brands.map((brand, index) => (
                        <span key={`duplicate-${index}`} className="mx-8 text-2xl md:text-4xl font-serif text-white/20 font-bold uppercase tracking-widest">
                            {brand}
                        </span>
                    ))}
                    {brands.map((brand, index) => (
                        <span key={`duplicate-2-${index}`} className="mx-8 text-2xl md:text-4xl font-serif text-white/20 font-bold uppercase tracking-widest">
                            {brand}
                        </span>
                    ))}
                </div>
                <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-primary to-transparent z-10" />
                <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-primary to-transparent z-10" />
            </div>
        </div>
    );
};

export default Marquee;
