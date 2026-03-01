'use client';

import React from 'react';
import { CalculationResults } from '@/lib/calculations';
import Tooltip from './Tooltip';

interface ResultsDisplayProps {
    results: CalculationResults;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
    const { bmr, tdee, targetCalories, macros, weeklyWeightChange } = results;

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ResultCard
                    label={<Tooltip content="Basal Metabolic Rate: Calories burned at complete rest.">BMR</Tooltip>}
                    value={bmr}
                    subtitle="Basal Metabolic Rate"
                    color="text-slate-800 dark:text-slate-200"
                />
                <ResultCard
                    label={<Tooltip content="Total Daily Energy Expenditure: Calories burned including daily activity.">TDEE</Tooltip>}
                    value={tdee}
                    subtitle="Daily Energy Spent"
                    color="text-slate-800 dark:text-slate-200"
                />
                <ResultCard label="Goal Calories" value={targetCalories} subtitle="Target for your goal" color="text-blue-600" large />
            </div>

            <div className="glass p-8 rounded-3xl shadow-xl">
                <h3 className="text-xl font-bold mb-6 flex justify-between items-center">
                    Daily Macronutrients
                    <span className="text-sm font-normal text-slate-500">{weeklyWeightChange}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <MacroCard label="Protein" grams={macros.protein.grams} percentage={macros.protein.percentage} color="bg-blue-500" />
                    <MacroCard label="Fats" grams={macros.fats.grams} percentage={macros.fats.percentage} color="bg-emerald-500" />
                    <MacroCard label="Carbs" grams={macros.carbs.grams} percentage={macros.carbs.percentage} color="bg-amber-500" />
                </div>

                <div className="mt-10">
                    <label className="label-text">Macro Ratio</label>
                    <div className="h-4 w-full flex rounded-full overflow-hidden bg-slate-100 dark:bg-slate-700">
                        <div style={{ width: `${macros.protein.percentage}%` }} className="bg-blue-500 h-full transition-all duration-1000" />
                        <div style={{ width: `${macros.fats.percentage}%` }} className="bg-emerald-500 h-full transition-all duration-1000" />
                        <div style={{ width: `${macros.carbs.percentage}%` }} className="bg-amber-500 h-full transition-all duration-1000" />
                    </div>
                    <div className="flex justify-between text-[10px] mt-2 font-medium uppercase tracking-wider text-slate-400">
                        <span>Protein {macros.protein.percentage}%</span>
                        <span>Fats {macros.fats.percentage}%</span>
                        <span>Carbs {macros.carbs.percentage}%</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ResultCard = ({ label, value, subtitle, color, large = false }: any) => (
    <div className="glass p-6 rounded-2xl flex flex-col items-center text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">{label}</p>
        <p className={`${large ? 'text-4xl' : 'text-2xl'} font-bold ${color} mb-1`}>{Math.round(value)}</p>
        <p className="text-[10px] text-slate-400">{subtitle}</p>
    </div>
);

const MacroCard = ({ label, grams, percentage, color }: any) => (
    <div className="flex flex-col items-center p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
        <div className={`w-2 h-2 rounded-full ${color} mb-3`} />
        <span className="text-sm font-semibold">{label}</span>
        <span className="text-2xl font-bold">{grams}g</span>
        <span className="text-xs text-slate-500">{percentage}%</span>
    </div>
);

export default ResultsDisplay;
