import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ThemeToggle';

export const metadata = {
    title: "How Many Calories Should I Eat to Lose Weight? The Ultimate Guide - calcalorie",
    description: "Learn the science of calorie deficits, BMR, and TDEE to sustainably reach your weight loss goals without starving yourself.",
};

export default function BlogPost() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "How Many Calories Should I Eat to Lose Weight? The Ultimate Guide",
        "description": "Learn the science of calorie deficits, BMR, and TDEE to sustainably reach your weight loss goals without starving yourself.",
        "image": "https://calcalorie.in/og-image.png",
        "author": {
            "@type": "Person",
            "name": "Dietitian Arjun"
        },
        "publisher": {
            "@type": "Organization",
            "name": "calcalorie",
            "logo": {
                "@type": "ImageObject",
                "url": "https://calcalorie.in/logo.png"
            }
        },
        "datePublished": "2026-03-01T00:00:00.000Z"
    };

    const breadcrumbLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://calcalorie.in" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://calcalorie.in/blog" },
            { "@type": "ListItem", "position": 3, "name": "How Many Calories Should I Eat to Lose Weight? The Ultimate Guide", "item": "https://calcalorie.in/blog/how-many-calories-to-lose-weight" }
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
                        <span className="text-slate-800 dark:text-slate-200 font-medium truncate">How Many Calories Should I Eat to Lose Weight? The Ultimate Guide</span>
                    </nav>

                    <div className="flex flex-wrap items-center gap-3 mb-6">
                        <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider rounded-full">
                            Weight Loss
                        </span>
                        <span className="text-sm text-slate-400">March 1, 2026 • 5 min read</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-8 leading-tight tracking-tight">
                        How Many Calories Should I Eat to Lose Weight? The Ultimate Guide
                    </h1>
                    <div className="flex items-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                        <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-xl">👤</div>
                        <div>
                            <p className="text-sm font-bold">Dietitian Arjun</p>
                            <p className="text-[10px] uppercase tracking-widest text-slate-500">Expert Contributor</p>
                        </div>
                    </div>
                </div>

                <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600">
                    <p>Weight loss is often treated as a complex mystery involving magic pills, secret diets, or extreme fasting. However, at its core, weight management is rooted in a fundamental biological principle: <strong>the energy balance</strong>. If you consume fewer calories than your body burns, you will lose weight. But how do you find that perfect &quot;sweet spot&quot; where you are losing fat efficiently without feeling starving or sacrificing your hard-earned muscle?</p>
                    <p>In this comprehensive guide, we will break down exactly how you should calculate your calorie needs to achieve sustainable, long-term weight loss.</p>

                    <h2>Step 1: Calculate Your Basal Metabolic Rate (BMR)</h2>
                    <p>Before you can figure out how much you should eat to lose weight, you need to understand how much energy your body uses just to stay alive. This is called your <strong>Basal Metabolic Rate (BMR)</strong>. Think of your BMR as the energy your body expends while you are in a coma—it&apos;s the calories burned by your brain to think, your heart to beat, and your lungs to breathe.</p>
                    <p>Your BMR makes up the vast majority (about 60-75%) of your daily calorie expenditure. You can easily calculate your BMR using our <Link href="/">free calorie calculator</Link>, which utilizes the highly accurate Mifflin-St Jeor equation.</p>

                    <h2>Step 2: Determine Your Total Daily Energy Expenditure (TDEE)</h2>
                    <p>While your BMR is your resting energy, your <strong>Total Daily Energy Expenditure (TDEE)</strong> is the total number of calories you burn in a 24-hour period, factoring in all your physical activity. This includes everything from fidgeting and walking to the kitchen, to your intense 1-hour gym sessions.</p>
                    <p>To find your TDEE, you multiply your BMR by an Activity Multiplier (ranging from 1.2 for sedentary individuals to 1.9 for professional athletes). <strong>Your TDEE is your maintenance number</strong>. If you eat this exact number of calories every day, your weight will not change.</p>

                    <h2>Step 3: Create a Sustainable Caloric Deficit</h2>
                    <p>Now for the most important step: creating the deficit. To lose weight, you must consume fewer calories than your TDEE. But how much less?</p>
                    <p>A safe, sustainable caloric deficit is typically <strong>300 to 500 calories below your TDEE</strong>. Since one pound of body fat contains roughly 3,500 calories, a 500-calorie daily deficit will lead to approximately 1 pound (0.45 kg) of fat loss per week.</p>
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800 my-6">
                        <strong>⚠️ Warning:</strong> Never eat below your BMR for extended periods. Extreme diets of 1,000 or 1,200 calories often backfire, leading to muscle loss, metabolic adaptation (your body slowing down to conserve energy), and severe hunger that inevitably causes binge eating.
                    </div>

                    <h2>Step 4: Prioritize Protein Intact</h2>
                    <p>When you are in a caloric deficit, your body is looking for energy. Without enough protein, it will break down your muscle tissue instead of fat. To prevent this, ensure you are eating <strong>1.6g to 2.2g of protein per kilogram of body weight</strong> per day. This will protect your muscles, keep you incredibly full, and actually increase your metabolism slightly since protein requires more energy to digest than fats or carbs.</p>

                    <h2>Conclusion</h2>
                    <p>Weight loss is a marathon, not a sprint. Calculate your TDEE, subtract 500 calories, hit your daily protein goal, and be patient. Consistency is the only &quot;secret&quot; to reaching your dream physique.</p>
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
