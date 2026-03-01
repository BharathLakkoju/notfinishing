import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ThemeToggle';

export const metadata = {
    title: "BMR vs TDEE: What's the Difference and Why Does it Matter? - calcalorie",
    description: "Stop confusing these two fundamental fitness terms. Understanding the exact difference between BMR and TDEE is the master key to controlling your metabolism.",
};

export default function BlogPost() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "BMR vs TDEE: What's the Difference and Why Does it Matter?",
        "description": "Stop confusing these two fundamental fitness terms. Understanding the exact difference between BMR and TDEE is the master key to controlling your metabolism.",
        "image": "https://calcalorie.in/og-image.png",
        "author": {
            "@type": "Person",
            "name": "Dr. Neha"
        },
        "publisher": {
            "@type": "Organization",
            "name": "calcalorie",
            "logo": {
                "@type": "ImageObject",
                "url": "https://calcalorie.in/logo.png"
            }
        },
        "datePublished": "2026-03-03T00:00:00.000Z"
    };

    const breadcrumbLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://calcalorie.in" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://calcalorie.in/blog" },
            { "@type": "ListItem", "position": 3, "name": "BMR vs TDEE Explained", "item": "https://calcalorie.in/blog/bmr-vs-tdee-explained" }
        ]
    };

    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

            <header className="glass border-b border-slate-200/50 dark:border-slate-800/50 mb-12">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/logo.ico" alt="calcalorie Logo" width={32} height={32} className="rounded-lg object-contain bg-blue-600/10 p-1" />
                        <h1 className="font-bold text-xl">calcalorie</h1>
                    </Link>
                    <nav className="flex items-center gap-6">
                        <Link href="/" className="text-sm font-medium hover:text-blue-500 transition-colors">Home</Link>
                        <Link href="/macro-calculator" className="text-sm font-medium hover:text-blue-500 transition-colors hidden md:block">Macro Calculator</Link>
                        <Link href="/blog" className="text-sm font-medium hover:text-blue-500 transition-colors">All Posts</Link>
                        <Link href="/faq" className="text-sm font-medium hover:text-blue-500 transition-colors hidden sm:block">FAQ</Link>
                        <ThemeToggle />
                    </nav>
                </div>
            </header>

            <article className="max-w-3xl mx-auto px-6">
                <div className="mb-12">
                    <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-8 whitespace-nowrap overflow-x-auto pb-2">
                        <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
                        <span>/</span>
                        <Link href="/blog" className="hover:text-blue-600 transition-colors">Blog</Link>
                        <span>/</span>
                        <span className="text-slate-800 dark:text-slate-200 font-medium truncate">BMR vs TDEE Explained</span>
                    </nav>

                    <div className="flex flex-wrap items-center gap-3 mb-6">
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider rounded-full">
                            Science
                        </span>
                        <span className="text-sm text-slate-400">March 3, 2026 • 4 min read</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-8 leading-tight tracking-tight">
                        BMR vs TDEE: What&apos;s the Difference and Why Does it Matter?
                    </h1>
                    <div className="flex items-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                        <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-xl">👤</div>
                        <div>
                            <p className="text-sm font-bold">Dr. Neha</p>
                            <p className="text-[10px] uppercase tracking-widest text-slate-500">Expert Contributor</p>
                        </div>
                    </div>
                </div>

                <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600">
                    <p>If you have ever downloaded a fitness app, read a diet blog, or talked to a personal trainer, you have undoubtedly been bombarded with acronyms: BMI, BMR, TDEE, NEAT, TEF. It can feel like you need a biology degree just to eat a sandwich.</p>
                    <p>However, out of all the fitness jargon, there are two terms that dictate 100% of your weight management success: <strong>BMR (Basal Metabolic Rate)</strong> and <strong>TDEE (Total Daily Energy Expenditure)</strong>. Mixing them up is the number one reason people fail to lose weight despite feeling like they are &quot;dieting.&quot; Let&apos;s clear the confusion once and for all.</p>

                    <h2>What is BMR (Basal Metabolic Rate)?</h2>
                    <p>Your BMR is the absolute minimum number of calories your body requires to keep you alive if you were to lay in bed all day and do absolutely nothing. It is the energy required to power your brain, beat your heart, inflate your lungs, and maintain your internal body temperature.</p>
                    <p><strong>Think of BMR as the energy your car uses while idling in the driveway.</strong> The engine is running, expanding fuel, but the car isn&apos;t actually going anywhere.</p>
                    <p>Your BMR is determined by your genetics, your age, your gender, and, most importantly, your total body mass and muscle mass. Larger individuals and those with more muscle have higher BMRs. <em>Rule of thumb: You should almost never eat below your BMR. Doing so forces your body into &quot;starvation mode,&quot; sacrificing muscle tissue and slowing down your metabolism.</em></p>

                    <h2>What is TDEE (Total Daily Energy Expenditure)?</h2>
                    <p>Your TDEE is the <em>total</em> number of calories you burn in a 24-hour period. It is your BMR <em>plus</em> all the movement and activity you do throughout the day. Your TDEE is made up of four components:</p>
                    <ol>
                        <li><strong>BMR:</strong> (Usually ~70% of TDEE)</li>
                        <li><strong>NEAT (Non-Exercise Activity Thermogenesis):</strong> The calories burned through subconscious movement, fidgeting, walking to your car, standing at a desk, etc. (Usually ~15% of TDEE).</li>
                        <li><strong>EAT (Exercise Activity Thermogenesis):</strong> The calories specifically burned during your dedicated workouts, like lifting weights or running. (Usually ~5-10% of TDEE).</li>
                        <li><strong>TEF (Thermic Effect of Food):</strong> The energy your body expends just to digest the food you eat. Interestingly, protein takes the most energy to digest! (Usually ~10% of TDEE).</li>
                    </ol>
                    <p><strong>Think of TDEE as the energy your car uses once you actually start driving it to work.</strong></p>

                    <h2>Why Does the Difference Matter?</h2>
                    <p>The difference matters because <strong>your TDEE is your maintenance calories</strong>, not your BMR.</p>
                    <p>A common mistake beginners make is calculating their BMR (let&apos;s say it is 1,600 calories) and thinking, &quot;Okay, to lose weight I need to eat 1,100 calories.&quot; This is a disastrously low amount of food. In reality, their TDEE might be 2,300 calories. Therefore, to lose weight safely, they only need to drop to 1,800 calories—which is <em>above</em> their BMR but <em>below</em> their TDEE.</p>
                    <p>By understanding this difference, you can successfully lose weight while eating significantly more food than you thought possible. Jump over to our <Link href="/">homepage calculator</Link> and find your exact BMR and TDEE right now!</p>
                </div>

                <div className="mt-20 p-8 glass rounded-3xl text-center">
                    <h3 className="text-xl font-bold mb-4">Ready to reach your goals?</h3>
                    <p className="text-slate-500 mb-8">Use our free calorie calculator to get your personalized metabolic profile in seconds.</p>
                    <Link href="/" className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-blue-600/30">
                        Take Me to Calculator
                    </Link>
                </div>
            </article>
        </main>
    );
}
