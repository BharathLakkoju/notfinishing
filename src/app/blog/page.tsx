import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ThemeToggle';

export const metadata = {
    title: "Fitness & Nutrition Blog - calcalorie",
    description: "Expert articles on weight loss, muscle gain, BMR, TDEE, and Indian nutrition.",
};

export default function BlogList() {
    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
            <header className="glass border-b border-slate-200/50 dark:border-slate-800/50 mb-12">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/logo.ico" alt="calcalorie Logo" width={32} height={32} className="rounded-lg object-contain bg-blue-600/10 p-1" />
                        <h1 className="font-bold text-xl">calcalorie</h1>
                    </Link>
                    <nav className="flex items-center gap-6">
                        <Link href="/" className="text-sm font-medium hover:text-blue-500 transition-colors">Home</Link>
                        <Link href="/macro-calculator" className="text-sm font-medium hover:text-blue-500 transition-colors hidden md:block">Macro Calculator</Link>
                        <Link href="/faq" className="text-sm font-medium hover:text-blue-500 transition-colors hidden sm:block">FAQ</Link>
                        <ThemeToggle />
                    </nav>
                </div>
            </header>

            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black mb-4 tracking-tight">Fitness & Nutrition <span className="text-blue-600">Blog</span></h2>
                    <p className="text-slate-500 dark:text-slate-400">Science-based advice for your fitness journey in India.</p>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    {/* Post 1 */}
                    <article className="glass p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all group">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider rounded-full">
                                Weight Loss
                            </span>
                            <span className="text-xs text-slate-400">March 1, 2026 • 5 min read</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-600 transition-colors">
                            <Link href="/blog/how-many-calories-to-lose-weight">How Many Calories Should I Eat to Lose Weight? The Ultimate Guide</Link>
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                            Learn the science of calorie deficits, BMR, and TDEE to sustainably reach your weight loss goals without starving yourself.
                        </p>
                        <Link
                            href="/blog/how-many-calories-to-lose-weight"
                            className="text-blue-600 font-bold text-sm flex items-center gap-2 group-hover:translate-x-1 transition-transform"
                        >
                            Read Article <span>→</span>
                        </Link>
                    </article>

                    {/* Post 2 */}
                    <article className="glass p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all group">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider rounded-full">
                                Nutrition
                            </span>
                            <span className="text-xs text-slate-400">March 2, 2026 • 6 min read</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-600 transition-colors">
                            <Link href="/blog/indian-foods-for-muscle-gain">Best Indian Foods for Muscle Gain: High Protein Vegetarian & Non-Veg Options</Link>
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                            Muscle building in a typical Indian household can be challenging due to carb-heavy diets. Here is exactly how to hit your protein goals with local foods.
                        </p>
                        <Link
                            href="/blog/indian-foods-for-muscle-gain"
                            className="text-blue-600 font-bold text-sm flex items-center gap-2 group-hover:translate-x-1 transition-transform"
                        >
                            Read Article <span>→</span>
                        </Link>
                    </article>

                    {/* Post 3 */}
                    <article className="glass p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all group">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider rounded-full">
                                Science
                            </span>
                            <span className="text-xs text-slate-400">March 3, 2026 • 4 min read</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-600 transition-colors">
                            <Link href="/blog/bmr-vs-tdee-explained">BMR vs TDEE: What&apos;s the Difference and Why Does it Matter?</Link>
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                            Stop confusing these two fundamental fitness terms. Understanding the exact difference between BMR and TDEE is the master key to controlling your metabolism.
                        </p>
                        <Link
                            href="/blog/bmr-vs-tdee-explained"
                            className="text-blue-600 font-bold text-sm flex items-center gap-2 group-hover:translate-x-1 transition-transform"
                        >
                            Read Article <span>→</span>
                        </Link>
                    </article>
                </div>
            </div>
        </main>
    );
}
