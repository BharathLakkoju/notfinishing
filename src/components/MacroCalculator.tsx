'use client';

import React, { useState } from 'react';
import { calculateMacros, MacroBreakdown } from '@/lib/calculations';

const MacroCalculator: React.FC = () => {
    const [targetCalories, setTargetCalories] = useState<number>(2500);
    const [weight, setWeight] = useState<number>(75);
    const [results, setResults] = useState<MacroBreakdown | null>(null);

    const handleCalculate = (e: React.FormEvent) => {
        e.preventDefault();
        const macros = calculateMacros(targetCalories, weight);
        setResults(macros);
    };

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-start">
            {/* Input Form */}
            <form onSubmit={handleCalculate} className="w-full md:w-1/2 space-y-6 glass p-8 rounded-3xl shadow-xl">
                <h3 className="text-2xl font-bold mb-6">Enter Your Details</h3>

                <div>
                    <label className="label-text">Target Calories (kcal)</label>
                    <input
                        type="number"
                        value={targetCalories}
                        onChange={(e) => setTargetCalories(Number(e.target.value))}
                        min="1000"
                        max="8000"
                        className="input-field"
                        required
                    />
                    <p className="text-xs text-slate-500 mt-2">The total number of calories you plan to eat daily.</p>
                </div>

                <div>
                    <label className="label-text">Body Weight (kg)</label>
                    <input
                        type="number"
                        value={weight}
                        onChange={(e) => setWeight(Number(e.target.value))}
                        min="30"
                        max="300"
                        className="input-field"
                        required
                    />
                    <p className="text-xs text-slate-500 mt-2">Required to accurately calculate your minimum protein needs.</p>
                </div>

                <button type="submit" className="btn-primary w-full mt-8">
                    Calculate Macros
                </button>
            </form>

            {/* Results Display */}
            <div className={`w-full md:w-1/2 glass p-8 rounded-3xl shadow-xl transition-all duration-500 ${results ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-4'}`}>
                <h3 className="text-2xl font-bold mb-6">Your Macro Breakdown</h3>

                {!results ? (
                    <div className="flex flex-col items-center justify-center h-48 text-slate-400 text-sm">
                        <div className="text-4xl mb-4 opacity-50">⚖️</div>
                        <p>Enter your targets to see the breakdown</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="p-4 rounded-2xl border border-blue-500/20 bg-blue-50 dark:bg-blue-900/10">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-bold text-blue-600 dark:text-blue-400">Protein (2.0g/kg)</span>
                                <span className="font-black text-xl">{results.protein.grams}g</span>
                            </div>
                            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2.5 mb-1 text-right">
                                <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${results.protein.percentage}%` }}></div>
                            </div>
                            <p className="text-right text-[10px] text-slate-500">{results.protein.calories} kcal ({results.protein.percentage}%)</p>
                        </div>

                        <div className="p-4 rounded-2xl border border-rose-500/20 bg-rose-50 dark:bg-rose-900/10">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-bold text-rose-600 dark:text-rose-400">Fats (25%)</span>
                                <span className="font-black text-xl">{results.fats.grams}g</span>
                            </div>
                            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2.5 mb-1 text-right">
                                <div className="bg-rose-500 h-2.5 rounded-full" style={{ width: `${results.fats.percentage}%` }}></div>
                            </div>
                            <p className="text-right text-[10px] text-slate-500">{results.fats.calories} kcal ({results.fats.percentage}%)</p>
                        </div>

                        <div className="p-4 rounded-2xl border border-emerald-500/20 bg-emerald-50 dark:bg-emerald-900/10">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-bold text-emerald-600 dark:text-emerald-400">Carbs (Remaining)</span>
                                <span className="font-black text-xl">{results.carbs.grams}g</span>
                            </div>
                            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2.5 mb-1 text-right">
                                <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: `${results.carbs.percentage}%` }}></div>
                            </div>
                            <p className="text-right text-[10px] text-slate-500">{results.carbs.calories} kcal ({results.carbs.percentage}%)</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MacroCalculator;
