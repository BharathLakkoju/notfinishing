import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ThemeToggle';
import MacroCalculator from '@/components/MacroCalculator';

export const metadata = {
    title: "Free Macro Calculator (India) - Protein, Carbs, Fats | calcalorie",
    description: "Calculate your exact daily macros—Protein, Carbs, and Fats—instantly. Stop guessing and start hitting your fitness goals with precision.",
};

export default function MacroPage() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "calcalorie Macro Calculator",
        "applicationCategory": "HealthAndFitnessApplication",
        "operatingSystem": "Any",
        "url": "https://calcalorie.in/macro-calculator",
        "description": "Calculate exact macros for weight loss, muscle gain, or maintenance.",
        "offers": {
            "@type": "Offer",
            "price": "0.00",
            "priceCurrency": "USD"
        }
    };

    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {/* Header */}
            <header className="glass border-b border-slate-200/50 dark:border-slate-800/50 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/logo.ico" alt="calcalorie Logo" width={32} height={32} className="rounded-lg object-contain bg-blue-600/10 p-1" />
                        <h1 className="font-bold text-xl">calcalorie</h1>
                    </Link>
                    <nav className="flex items-center gap-6">
                        <Link href="/" className="text-sm font-medium hover:text-blue-500 transition-colors">Calorie Calculator</Link>
                        <Link href="/blog" className="text-sm font-medium hover:text-blue-500 transition-colors hidden sm:block">Blog</Link>
                        <ThemeToggle />
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <div className="max-w-6xl mx-auto px-6 mt-16 lg:mt-24 mb-16 text-center">
                <span className="px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider rounded-full mb-6 inline-block">
                    Free Tool
                </span>
                <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
                    Dial In Your <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">Macros</span>
                </h2>
                <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    Already know your Target Calories? Enter them below to get an instant, optimized breakdown of exactly how much Protein, Fats, and Carbs you need to eat every day.
                </p>
            </div>

            {/* Tool */}
            <div className="max-w-6xl mx-auto px-6 mb-24">
                <MacroCalculator />
            </div>

            {/* SEO Content Section */}
            <div className="max-w-3xl mx-auto px-6 prose prose-slate dark:prose-invert">
                <h2>Why Do Macros Matter?</h2>
                <p>
                    While your <strong>Total Calories</strong> determine whether you lose weight or gain weight, your <strong>Macronutrients (Macros)</strong> determine the <em>quality</em> of that weight.
                </p>
                <ul>
                    <li><strong>Protein:</strong> Essential for building and retaining muscle mass. Highly satiating, keeping you full throughout the day.</li>
                    <li><strong>Fats:</strong> Critical for hormone production (like testosterone), brain health, and absorbing essential vitamins.</li>
                    <li><strong>Carbohydrates:</strong> Your body's preferred and most efficient energy source for intense workouts and recovery.</li>
                </ul>
                <p>
                    By tracking both calories <em>and</em> your macros, you ensure that weight loss comes from fat (not muscle), and weight gain comes from muscle (not just fat).
                </p>
            </div>
        </main>
    );
}
