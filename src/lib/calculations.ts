export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'very_active' | 'athlete';
export type Goal = 'weight_loss' | 'muscle_gain' | 'maintenance';

export interface UserMetrics {
    gender: Gender;
    age: number;
    height: number;
    weight: number;
    activityLevel: ActivityLevel;
    goal: Goal;
}

export interface MacroBreakdown {
    protein: { grams: number; calories: number; percentage: number };
    fats: { grams: number; calories: number; percentage: number };
    carbs: { grams: number; calories: number; percentage: number };
}

export interface CalculationResults {
    bmr: number;
    tdee: number;
    targetCalories: number;
    macros: MacroBreakdown;
    weeklyWeightChange: string;
}

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    very_active: 1.725,
    athlete: 1.9,
};

export function calculateBMR(metrics: UserMetrics): number {
    const { weight, height, age, gender } = metrics;
    if (gender === 'male') {
        return 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        return 10 * weight + 6.25 * height - 5 * age - 161;
    }
}

export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
    return bmr * ACTIVITY_MULTIPLIERS[activityLevel];
}

export function calculateTargetCalories(tdee: number, goal: Goal): number {
    switch (goal) {
        case 'weight_loss':
            return tdee - 500;
        case 'muscle_gain':
            return tdee + 300;
        case 'maintenance':
        default:
            return tdee;
    }
}

export function calculateMacros(targetCalories: number, weight: number): MacroBreakdown {
    // Protein: 2.0g per kg (within 1.6-2.2 range)
    const proteinGrams = 2.0 * weight;
    const proteinCalories = proteinGrams * 4;

    // Fats: 25% of calories (within 20-30% range)
    const fatCalories = targetCalories * 0.25;
    const fatGrams = fatCalories / 9;

    // Carbs: Remaining calories
    const carbCalories = targetCalories - proteinCalories - fatCalories;
    const carbGrams = carbCalories / 4;

    const total = proteinCalories + fatCalories + carbCalories;

    return {
        protein: {
            grams: Math.round(proteinGrams),
            calories: Math.round(proteinCalories),
            percentage: Math.round((proteinCalories / total) * 100),
        },
        fats: {
            grams: Math.round(fatGrams),
            calories: Math.round(fatCalories),
            percentage: Math.round((fatCalories / total) * 100),
        },
        carbs: {
            grams: Math.round(carbGrams),
            calories: Math.round(carbCalories),
            percentage: Math.round((carbCalories / total) * 100),
        },
    };
}

export function performFullCalculation(metrics: UserMetrics): CalculationResults {
    const bmr = calculateBMR(metrics);
    const tdee = calculateTDEE(bmr, metrics.activityLevel);
    const targetCalories = calculateTargetCalories(tdee, metrics.goal);
    const macros = calculateMacros(targetCalories, metrics.weight);

    let weeklyWeightChange = '0 kg';
    if (metrics.goal === 'weight_loss') {
        weeklyWeightChange = 'approx -0.5 kg';
    } else if (metrics.goal === 'muscle_gain') {
        weeklyWeightChange = 'approx +0.25 kg';
    }

    return {
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        targetCalories: Math.round(targetCalories),
        macros,
        weeklyWeightChange,
    };
}
