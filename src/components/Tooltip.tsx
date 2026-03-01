'use client';

import React, { useState } from 'react';

interface TooltipProps {
    content: string;
    children: React.ReactNode;
    className?: string;
}

const Tooltip: React.FC<TooltipProps> = ({ content, children, className }) => {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <span
            className={`relative inline-block group ${className || ''}`}
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
            onFocus={() => setIsVisible(true)}
            onBlur={() => setIsVisible(false)}
        >
            <span className="cursor-help border-b border-dotted border-slate-400 dark:border-slate-500 whitespace-nowrap">
                {children}
            </span>

            {isVisible && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 p-3 bg-slate-900 dark:bg-slate-800 text-white text-[10px] leading-relaxed rounded-xl shadow-2xl z-50 animate-fade-in pointer-events-none block">
                    {content}
                    <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-8 border-transparent border-t-slate-900 dark:border-t-slate-800 block"></span>
                </span>
            )}
        </span>
    );
};

export default Tooltip;
