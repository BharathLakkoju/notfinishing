import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ThemeToggle';

export const metadata = {
    title: "Frequently Asked Questions (FAQ) - calcalorie",
    description: "Get answers to your most burning questions about BMR, TDEE, macros, and weight loss strategies.",
};

const FAQS = [
    {
        question: "How many calories should I eat to lose weight?",
        answer: "A safe and sustainable approach is to eat 300 to 500 calories below your Total Daily Energy Expenditure (TDEE). This typically results in about 0.5 kg of weight loss per week without causing muscle loss or metabolic slowdown."
    },
    {
        question: "What is the difference between BMR and TDEE?",
        answer: "Basal Metabolic Rate (BMR) is the number of calories your body burns at complete rest just to keep you alive (breathing, organ function). Total Daily Energy Expenditure (TDEE) is your BMR plus the calories you burn through daily activities and exercise."
    },
    {
        question: "Are all calories the same?",
        answer: "For pure weight loss or gain, the primary factor is the total number of calories. However, where those calories come from (your macros) determines your body composition, energy levels, and satiety. For example, 100 calories of protein will keep you full much longer than 100 calories of sugar."
    },
    {
        question: "What are the best Indian foods for muscle gain?",
        answer: "If you are a vegetarian, paneer, Greek yogurt, soy chunks, and lentils (dal) combined with rice/roti are excellent. If you are non-vegetarian, eggs, chicken breast, and fish are the best sources of high-quality, bioavailable protein in India."
    },
    {
        question: "Can I target belly fat specifically?",
        answer: "No, 'spot reduction' is a myth. When you are in a calorie deficit, your body decides where to pull fat from based on genetics. To lose belly fat, you need to lower your overall body fat percentage through a consistent calorie deficit and exercise."
    },
    {
        question: "Should I count macros or just calories?",
        answer: "If you are a beginner looking to simply lose weight, counting total calories is often enough. If you want to build muscle or change your physical appearance (body recomposition), you should track your macros, especially making sure you hit your daily protein goal."
    },
    {
        question: "Is intermittent fasting better than eating multiple meals?",
        answer: "Intermittent fasting is simply a tool to help you stay in a calorie deficit. It doesn't have magical weight-loss properties compared to eating 3 or 5 meals a day, provided total daily calories are the same. Choose the eating schedule that you can stick to consistently."
    }
];

export default function FAQPage() {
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
                        <Link href="/blog" className="text-sm font-medium hover:text-blue-500 transition-colors">Blog</Link>
                        <ThemeToggle />
                    </nav>
                </div>
            </header>

            <div className="max-w-3xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-black mb-4 tracking-tight">Frequently Asked <span className="text-blue-600">Questions</span></h1>
                    <p className="text-slate-500 dark:text-slate-400">Everything you need to know about calculating your daily needs.</p>
                </div>

                <div className="space-y-6">
                    {FAQS.map((faq, index) => (
                        <details key={index} className="group glass p-6 rounded-2xl cursor-pointer">
                            <summary className="font-bold text-lg text-slate-800 dark:text-slate-200 list-none flex justify-between items-center outline-none">
                                {faq.question}
                                <span className="text-blue-500 group-open:rotate-180 transition-transform duration-300">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </span>
                            </summary>
                            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                                    {faq.answer}
                                </p>
                            </div>
                        </details>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="mb-6 font-medium">Ready to find out your exact numbers?</p>
                    <Link href="/" className="btn-primary inline-block">Calculate My Calories Now</Link>
                </div>
            </div>
        </main>
    );
}
