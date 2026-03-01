'use client';

import React, { useState } from 'react';
import { UserMetrics } from '@/lib/calculations';
import Tooltip from './Tooltip';

interface CalculatorFormProps {
    onCalculate: (metrics: UserMetrics) => void;
}

const CalculatorForm: React.FC<CalculatorFormProps> = ({ onCalculate }) => {
    const [metrics, setMetrics] = useState<UserMetrics>({
        gender: 'male',
        age: 25,
        height: 175,
        weight: 70,
        activityLevel: 'moderate',
        goal: 'maintenance',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setMetrics((prev) => ({
            ...prev,
            [name]: name === 'age' || name === 'height' || name === 'weight' ? Number(value) : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onCalculate(metrics);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 glass p-8 rounded-3xl shadow-xl">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="label-text">Gender</label>
                    <select
                        name="gender"
                        value={metrics.gender}
                        onChange={handleChange}
                        className="input-field"
                    >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                </div>
                <div>
                    <label className="label-text">Age</label>
                    <input
                        type="number"
                        name="age"
                        value={metrics.age}
                        onChange={handleChange}
                        min="10"
                        max="100"
                        className="input-field"
                        required
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="label-text">Height (cm)</label>
                    <input
                        type="number"
                        name="height"
                        value={metrics.height}
                        onChange={handleChange}
                        min="100"
                        max="250"
                        className="input-field"
                        required
                    />
                </div>
                <div>
                    <label className="label-text">Weight (kg)</label>
                    <input
                        type="number"
                        name="weight"
                        value={metrics.weight}
                        onChange={handleChange}
                        min="30"
                        max="300"
                        className="input-field"
                        required
                    />
                </div>
            </div>

            <div>
                <div>
                    <label className="label-text">
                        <Tooltip content="Choose a multiplier based on your weekly physical activity level." className="z-50">Activity Level</Tooltip>
                    </label>
                    <select
                        name="activityLevel"
                        value={metrics.activityLevel}
                        onChange={handleChange}
                        className="input-field"
                    >
                        <option value="sedentary">Sedentary (Little/no exercise)</option>
                        <option value="light">Lightly Active (1-3 days/week)</option>
                        <option value="moderate">Moderately Active (3-5 days/week)</option>
                        <option value="very_active">Very Active (6-7 days/week)</option>
                        <option value="athlete">Athlete (Physical job/2x day training)</option>
                    </select>
                </div>

                <div>
                    <label className="label-text">
                        <Tooltip content="Whether you want to lose fat, gain muscle weight, or stay the same." className="z-50">Your Goal</Tooltip>
                    </label>
                    <select
                        name="goal"
                        value={metrics.goal}
                        onChange={handleChange}
                        className="input-field border-blue-500/50"
                    >
                        <option value="weight_loss">Weight Loss</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="muscle_gain">Muscle Gain</option>
                    </select>
                </div>
            </div>

            <button type="submit" className="btn-primary w-full mt-4">
                Calculate My Daily Needs
            </button>
        </form>
    );
};

export default CalculatorForm;
