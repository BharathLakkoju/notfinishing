import React from 'react';
import Link from 'next/link';

export default function Disclaimer() {
    return (
        <main className="max-w-4xl mx-auto px-6 py-20 prose prose-slate dark:prose-invert">
            <h1 className="text-3xl font-bold mb-8">Medical Disclaimer</h1>
            <p>Last updated: March 2026</p>

            <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-2xl border-l-4 border-red-500 mb-8">
                <p className="font-bold text-red-800 dark:text-red-200 uppercase tracking-widest text-sm mb-2">Important Notice</p>
                <p>The information provided on calcalorie is for educational and informational purposes only. It is not intended as medical advice.</p>
            </div>

            <p>Please consult with a healthcare professional before starting any new diet, exercise, or supplement program. Do not disregard professional medical advice or delay seeking it because of something you have read on this website.</p>

            <p>Any weight loss or muscle gain results shown by the calculator are estimates based on scientific formulas (Mifflin-St Jeor), but individual results may vary significantly based on genetics, metabolic health, and other factors.</p>

            <p className="text-slate-500 max-w-2xl mx-auto">
                By using this website, you agree to these terms. Please also review our <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>.
            </p>
            <div className="mt-12">
                <Link href="/" className="text-blue-600 font-bold">← Back to Home</Link>
            </div>
        </main>
    );
}
