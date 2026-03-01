import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://calcalorie.in'),
  title: "Free Calorie Calculator - BMR & TDEE for Weight Loss (No Login)",
  description: "The most accurate calorie calculator for the Indian fitness community. Calculate your BMR, TDEE, and Macros to lose weight or build muscle with Indian diet suggestions.",
  keywords: ["calorie calculator", "bmr calculator", "tdee calculator", "calorie calculator india", "weight loss calculator", "macros calculator", "indian diet plan"],
  alternates: {
    canonical: "https://calcalorie.in",
  },
  openGraph: {
    title: "Free Calorie Calculator - calcalorie",
    description: "Calculate your daily calorie needs for weight loss & muscle gain.",
    url: "https://calcalorie.in",
    siteName: "calcalorie",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthApplication",
    "name": "calcalorie Calorie Calculator",
    "description": "A free tool to calculate BMR, TDEE, and Macronutrients with Indian food suggestions.",
    "applicationCategory": "HealthApplication",
    "operatingSystem": "Web",
    "url": "https://calcalorie.in",
    "author": {
      "@type": "Organization",
      "name": "calcalorie"
    }
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How many calories should I eat to lose weight?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "To lose weight, you should typically eat 500 calories less than your Total Daily Energy Expenditure (TDEE)."
        }
      },
      {
        "@type": "Question",
        "name": "What is BMR?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Basal Metabolic Rate (BMR) is the number of calories your body burns at rest to maintain vital functions."
        }
      }
    ]
  };

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
        {/* Google Analytics Placeholder */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
