import React from 'react';

const SEOContent = () => {
    return (
        <div className="prose prose-slate dark:prose-invert max-w-none mt-16 glass p-8 md:p-12 rounded-3xl shadow-xl">
            <h1 className="text-3xl font-bold mb-8">Understanding Your Daily Calorie Needs: A Comprehensive Guide to BMR and TDEE</h1>

            <p className="lead text-lg mb-6">
                Whether you want to lose weight, build muscle, or maintain your current physique, understanding how many calories your body needs is the first step toward success. This guide explains the science behind calculations like BMR and TDEE and how you can use them to reach your fitness goals.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">What is BMR (Basal Metabolic Rate)?</h2>
            <p>
                Your Basal Metabolic Rate (BMR) is the number of calories your body needs to perform basic, life-sustaining functions while at rest. Even if you were to spend the entire day in bed, your body would still burn calories to keep your heart beating, lungs breathing, and brain functioning.
            </p>
            <p>
                BMR is influenced by several factors, including your age, gender, height, and weight. In our calculator, we use the <strong>Mifflin-St Jeor Equation</strong>, which is widely considered the most accurate formula for predicting BMR in modern populations.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">What is TDEE (Total Daily Energy Expenditure)?</h2>
            <p>
                While BMR accounts for your resting energy, your Total Daily Energy Expenditure (TDEE) takes your physical activity into account. TDEE is the total number of calories you burn in a 24-hour period, including exercise, work, and even walking around your house.
            </p>
            <p>
                To calculate TDEE, we multiply your BMR by an activity factor:
            </p>
            <ul>
                <li><strong>Sedentary:</strong> 1.2 (little to no exercise)</li>
                <li><strong>Lightly Active:</strong> 1.375 (1-3 days/week)</li>
                <li><strong>Moderately Active:</strong> 1.55 (3-5 days/week)</li>
                <li><strong>Very Active:</strong> 1.725 (6-7 days/week)</li>
                <li><strong>Athlete:</strong> 1.9 (Double workouts or physical job)</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Calorie Calculator India: Why Local Context Matters</h2>
            <p>
                In India, the diet is often carb-heavy, with staples like rice, chapati, and dal. When using a <strong>calorie calculator India</strong>, it's essential to understand how these foods fit into your macro split. For example, a high-protein diet for muscle gain might require replacing some carbs with paneer, eggs, or chicken.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">How to Lose Weight with Calories</h2>
            <p>
                Weight loss boils down to a simple principle: the <strong>calorie deficit</strong>. If you eat fewer calories than your TDEE, your body will tap into its fat stores for energy. A safe and sustainable deficit is usually around 500 calories per day, which leads to approximately 0.5 kg of weight loss per week.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Macros Explained: Protein, Carbs, and Fats</h2>
            <p>
                Calories provide the energy, but macronutrients (macros) determine your body composition.
            </p>
            <p>
                However, simply eating &quot;healthy&quot; isn&apos;t enough. Without tracking calories and macros properly, it is easy to over-consume calorie-dense foods like peanut butter, nuts, and cooking oils.
            </p>
            <p>
                Losing fat doesn&apos;t mean starving yourself. A sustainable calorie deficit (typically 300-500 calories below your TDEE) combined with high protein intake (1.6g - 2.2g per kg of body weight) ensures you lose fat while preserving hard-earned muscle.
            </p>
            <ul>
                <li><strong>Protein (4 cal/g):</strong> Essential for muscle repair and satiety. Aim for 1.6g to 2.2g per kg of body weight.</li>
                <li><strong>Fats (9 cal/g):</strong> Crucial for hormone production and brain health. Usually 20-30% of total calories.</li>
                <li><strong>Carbohydrates (4 cal/g):</strong> Your body's primary energy source. The remaining calories after protein and fats are carved out.</li>
            </ul>

            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl my-8 border-l-4 border-blue-500">
                <h3 className="text-xl font-bold mb-2">Scientific Reference</h3>
                <p className="text-sm italic">
                    Mifflin MD, St Jeor ST, Hill LA, Scott BJ, Daugherty SA, Koh YO. A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr. 1990;51(2):241-247.
                </p>
            </div>

            <h2 className="text-2xl font-bold mt-8 mb-4">Frequently Asked Questions (FAQ)</h2>
            <div className="space-y-4">
                <details className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl cursor-pointer">
                    <summary className="font-semibold">How many calories should I eat to lose weight?</summary>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Subtract 500 calories from your TDEE to lose roughly 0.5 kg per week safely.</p>
                </details>
                <details className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl cursor-pointer">
                    <summary className="font-semibold">Is BMR the same as metabolism?</summary>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">BMR is a component of your metabolism, representing the resting part. Metabolism also includes the energy used for digestion (TEF) and activity.</p>
                </details>
                <details className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl cursor-pointer">
                    <summary className="font-semibold">What are the best Indian foods for muscle gain?</summary>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Paneer, chicken breast, eggs, soy chunks, and dal are excellent Indian protein sources for muscle building.</p>
                </details>
            </div>

            {/* AdSense Placeholder */}
            <div className="w-full h-32 bg-slate-200 dark:bg-slate-800 flex items-center justify-center rounded-xl my-12 border-2 border-dashed border-slate-300 dark:border-slate-700">
                <p className="text-slate-400 font-medium">Google AdSense Placeholder - In-feed Ad</p>
            </div>

            <h2 className="text-2xl font-bold mt-8 mb-4">Sample Indian Diet Plan for Weight Loss</h2>
            <p>
                A typical weight loss day for an Indian adult might look like:
            </p>
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                <thead>
                    <tr>
                        <th className="px-4 py-2 text-left text-sm font-bold">Meal</th>
                        <th className="px-4 py-2 text-left text-sm font-bold">Suggestion</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td className="px-4 py-2 text-sm">Breakfast</td><td className="px-4 py-2 text-sm">Oats with milk/curd or Veggie Poha</td></tr>
                    <tr><td className="px-4 py-2 text-sm">Mid-Morning</td><td className="px-4 py-2 text-sm">One fruit (Apple/Guava) or handful of nuts</td></tr>
                    <tr><td className="px-4 py-2 text-sm">Lunch</td><td className="px-4 py-2 text-sm">1 Chapati + Dal + Large Bowl of Salad + Sabzi</td></tr>
                    <tr><td className="px-4 py-2 text-sm">Evening</td><td className="px-4 py-2 text-sm">Green Tea + Roasted Makhana</td></tr>
                    <tr><td className="px-4 py-2 text-sm">Dinner</td><td className="px-4 py-2 text-sm">Grilled Paneer/Chicken or Moong Dal Chilla</td></tr>
                </tbody>
            </table>
        </div>
    );
};

export default SEOContent;
