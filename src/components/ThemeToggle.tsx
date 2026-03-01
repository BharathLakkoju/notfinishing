'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    if (!mounted) {
        return <button className="p-2 rounded-full border border-transparent w-[38px] h-[38px]"></button>;
    }

    const currentTheme = theme === 'system' ? resolvedTheme : theme;

    return (
        <button
            onClick={() => setTheme(currentTheme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-colors hover:bg-slate-200 dark:hover:bg-slate-800 flex items-center justify-center"
            aria-label="Toggle theme"
        >
            {currentTheme === 'dark' ? (
                <Sun size={18} className="text-amber-400" />
            ) : (
                <Moon size={18} className="text-slate-600" />
            )}
        </button>
    );
}
