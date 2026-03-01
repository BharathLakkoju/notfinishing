import React from 'react';
import Link from 'next/link';

export default function PrivacyPolicy() {
    return (
        <main className="max-w-4xl mx-auto px-6 py-20 prose prose-slate dark:prose-invert">
            <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
            <p>Last updated: March 2026</p>

            <p>Welcome to calcalorie. Your privacy is important to us. Here&apos;s a quick summary of how we handle your data:</p>

            <h2>1. No Data Storage</h2>
            <p>We do not store any personal metrics (age, height, weight, activity level) on our servers. All calculations are performed on the client-side (in your browser).</p>

            <h2>2. Cookies and Third-party Services</h2>
            <p>We use Google Analytics and Google AdSense, which may use cookies to improve user experience and show relevant advertisements. These third-party services have their own privacy policies.</p>

            <h2>3. Log Data</h2>
            <p>Like many site operators, we collect information that your browser sends whenever you visit our site (e.g., your IP address, browser type, pages visited).</p>

            <div className="mt-12">
                <Link href="/" className="text-blue-600 font-bold">← Back to Home</Link>
            </div>
        </main>
    );
}
