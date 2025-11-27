import React from 'react';
import { cn } from '../lib/utils';

const AnimatedButton = ({ children, className, variant = 'primary', onClick }) => {
    const isPrimary = variant === 'primary';

    const baseClasses = "group relative px-8 py-4 font-semibold rounded-full overflow-hidden transition-all hover:scale-105 flex items-center justify-center gap-2";
    const variantClasses = isPrimary
        ? "bg-primary text-white border border-transparent hover:border-accent/50"
        : "bg-accent text-primary border border-transparent hover:bg-white hover:text-primary";

    return (
        <button
            className={cn(baseClasses, variantClasses, className)}
            onClick={onClick}
        >
            <div className="relative overflow-hidden">
                <div className="flex items-center gap-2 transition-transform duration-300 group-hover:-translate-y-[150%]">
                    {children}
                </div>
                <div className="absolute inset-0 flex items-center gap-2 translate-y-[150%] transition-transform duration-300 group-hover:translate-y-0 text-accent">
                    {children}
                </div>
            </div>
        </button>
    );
};

export default AnimatedButton;
