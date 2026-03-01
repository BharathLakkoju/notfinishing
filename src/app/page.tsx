'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import CalculatorForm from '@/components/CalculatorForm';
import ResultsDisplay from '@/components/ResultsDisplay';
import DietSuggestions from '@/components/DietSuggestions';
import SEOContent from '@/components/SEOContent';
import ThemeToggle from '@/components/ThemeToggle';
import { UserMetrics, CalculationResults, performFullCalculation } from '@/lib/calculations';

export default function Home() {
  const [results, setResults] = useState<CalculationResults | null>(null);
  const [goal, setGoal] = useState<'weight_loss' | 'muscle_gain' | 'maintenance'>('maintenance');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const handleCalculate = (metrics: UserMetrics) => {
    const res = performFullCalculation(metrics);
    setResults(res);
    setGoal(metrics.goal);

    // Scroll to results on mobile
    if (window.innerWidth < 768) {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500 pb-20">
      {/* Header / Nav */}
      <header className="sticky top-0 z-50 glass border-b border-slate-200/50 dark:border-slate-800/50 mb-12">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/logo.ico" alt="calcalorie Logo" width={32} height={32} className="rounded-lg object-contain bg-blue-600/10 p-1" />
            <h1 className="font-bold text-xl hidden sm:block">calcalorie</h1>
          </div>

          <nav className="flex items-center gap-4 sm:gap-6">
            <a href="#guide" className="text-xs sm:text-sm font-medium hover:text-blue-500 transition-colors">Guide</a>
            <Link href="/macro-calculator" className="text-xs sm:text-sm font-medium hover:text-blue-500 transition-colors hidden md:block">Macro Calculator</Link>
            <Link href="/blog" className="text-xs sm:text-sm font-medium hover:text-blue-500 transition-colors">Blog</Link>
            <Link href="/faq" className="text-xs sm:text-sm font-medium hover:text-blue-500 transition-colors hidden sm:block">FAQ</Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
            Free <span className="text-blue-600">Calorie Calculator</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Calculate your BMR & TDEE accurately for weight loss or muscle gain.
            Get personalized Indian diet suggestions and macro breakdowns without signing in.
          </p>
        </div>

        {/* AdSense Placeholder - Top Banner */}
        <div className="w-full h-24 bg-slate-100 dark:bg-slate-900 flex items-center justify-center rounded-2xl mb-12 border border-slate-200 dark:border-slate-800">
          <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">Advertisement - Header</p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form Side */}
          <div className="lg:col-span-5">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 flex items-center justify-center text-xs">1</span>
              Enter Your Metrics
            </h3>
            <CalculatorForm onCalculate={handleCalculate} />
          </div>

          {/* Results Side */}
          <div id="results-section" className="lg:col-span-7 scroll-mt-24">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 flex items-center justify-center text-xs">2</span>
              Your Results
            </h3>
            {results ? (
              <>
                <ResultsDisplay results={results} />
                <DietSuggestions goal={goal} />
              </>
            ) : (
              <div className="glass h-[400px] flex flex-col items-center justify-center rounded-3xl border-dashed border-2 border-slate-300 dark:border-slate-700 opacity-60">
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center mb-4">
                  📊
                </div>
                <p className="text-slate-500 font-medium">Complete the form to see your results</p>
              </div>
            )}
          </div>
        </div>

        {/* SEO Section */}
        <section id="guide" className="scroll-mt-24">
          <SEOContent />
        </section>

        {/* Blog Preview Section */}
        <section className="mt-20">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-2">Latest from our Blog</h3>
              <p className="text-sm text-slate-500">Expert tips on fitness and nutrition in India.</p>
            </div>
            <Link href="/blog" className="text-blue-600 font-bold text-sm hover:underline">View All Posts →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BlogCard
              title="How Many Calories Should I Eat to Lose Weight?"
              slug="how-many-calories-to-lose-weight"
              excerpt="Learn the science of calorie deficits and reach your goals."
            />
            <BlogCard
              title="Best Indian Foods for Muscle Gain"
              slug="indian-foods-for-muscle-gain"
              excerpt="Hit your protein goals with local vegetarian and non-veg foods."
            />
            <BlogCard
              title="BMR vs TDEE: What's the Difference?"
              slug="bmr-vs-tdee-explained"
              excerpt="Master your metabolism by understanding these key terms."
            />
          </div>
        </section>
      </div>

      <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 pt-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
          <div>
            <h4 className="font-bold mb-4">calcalorie</h4>
            <p className="text-sm text-slate-500">The most accurate BMR and TDEE calculator tailored for the Indian fitness community.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Links</h4>
            <ul className="text-sm text-slate-500 space-y-2">
              <li><Link href="/macro-calculator" className="hover:text-blue-500">Macro Calculator</Link></li>
              <li><Link href="/blog" className="hover:text-blue-500">Fitness Blog</Link></li>
              <li><Link href="/faq" className="hover:text-blue-500">FAQ</Link></li>
              <li><a href="/privacy" className="hover:text-blue-500">Privacy Policy</a></li>
              <li><a href="/disclaimer" className="hover:text-blue-500">Medical Disclaimer</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Disclaimer</h4>
            <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-widest">
              Information provided is for educational purposes only. Consult a doctor before starting any new diet or exercise program.
            </p>
          </div>
        </div>
        <div className="bg-slate-100 dark:bg-slate-900 py-4 text-center">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">© 2026 calcalorie - All Rights Reserved</p>
        </div>
      </footer>
    </main>
  );
}

const BlogCard = ({ title, slug, excerpt }: { title: string, slug: string, excerpt: string }) => (
  <div className="glass p-6 rounded-2xl flex flex-col hover:shadow-lg transition-all border border-slate-100 dark:border-slate-800">
    <h4 className="font-bold mb-3 line-clamp-2 group-hover:text-blue-600">
      <Link href={`/blog/${slug}`}>{title}</Link>
    </h4>
    <p className="text-xs text-slate-500 mb-4 line-clamp-3 leading-relaxed">{excerpt}</p>
    <Link href={`/blog/${slug}`} className="text-blue-600 text-xs font-bold mt-auto self-start hover:underline">Read More →</Link>
  </div>
);
