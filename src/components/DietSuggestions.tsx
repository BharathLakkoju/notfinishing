'use client';

import React from 'react';
import { Goal } from '@/lib/calculations';

interface DietSuggestionsProps {
    goal: Goal;
}

const DietSuggestions: React.FC<DietSuggestionsProps> = ({ goal }) => {
    const suggestions = goal === 'muscle_gain' ? muscleGainDiet : weightLossDiet;

    return (
        <div className="glass p-8 rounded-3xl shadow-xl mt-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,2V14H18.5V22H21V2C18.24,2 16,4.24 16,7V2Z" />
                </svg>
            </div>

            <h2 className="text-2xl font-bold mb-6">
                Recommended {goal === 'muscle_gain' ? 'Muscle Gain' : 'Weight Loss'} Diet <br />
                <span className="text-blue-500 font-medium text-lg">Indian Context Suggestions</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {suggestions.map((item, index) => (
                    <div key={index} className="flex items-center p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-500/30 transition-all group">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                            <span className="text-xl">{item.icon}</span>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-800 dark:text-slate-200">{item.name}</h4>
                            <p className="text-xs text-slate-500">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-2xl">
                <p className="text-sm text-amber-800 dark:text-amber-200 font-medium">
                    💡 Pro Tip: Focus on portion control and use minimal oil. Prefer steamed idlis and grilled items over deep-fried snacks for better results.
                </p>
            </div>
        </div>
    );
};

const weightLossDiet = [
    { name: 'Idli + Sambar', description: 'Steamed, low calorie, probiotic', icon: '🍚' },
    { name: 'Upma', description: 'Semolina with fiber-rich veggies', icon: '🥣' },
    { name: 'Grilled Chicken', description: 'Lean protein, low fat', icon: '🍗' },
    { name: 'Dal + Rice', description: 'Complete protein (portion control)', icon: '🍲' },
    { name: 'Paneer Bhurji', description: 'High protein, satiating', icon: '🥘' },
    { name: 'Curd / Buttermilk', description: 'Digestive aid, probiotic', icon: '🥛' },
];

const muscleGainDiet = [
    { name: 'Egg Omelette', description: 'Fast absorbing protein', icon: '🍳' },
    { name: 'Peanut Butter', description: 'Healthy fats & calories', icon: '🥜' },
    { name: 'Chicken Curry', description: 'Mass-building protein source', icon: '🥘' },
    { name: 'Banana Shake', description: 'Quick calorie & carb boost', icon: '🥤' },
    { name: 'Sprouts Salad', description: 'Plant protein & micronutrients', icon: '🥗' },
    { name: 'Paneer Paratha', description: 'Calorie dense, high protein', icon: '🫓' },
];

export default DietSuggestions;
