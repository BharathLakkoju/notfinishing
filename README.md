# CalCalorie

> A free calorie and macro calculator for fitness goals — built for the Indian diet.

**Live site:** [calcalorie.in](https://calcalorie.in)

---

## About

CalCalorie helps users calculate their daily calorie needs and macronutrient targets based on personal stats and activity levels. The app pairs a clean calculator UI with informational blog content tailored to Indian nutrition and fitness.

## Features

- **Calorie Calculator** — Calculates TDEE (Total Daily Energy Expenditure) based on age, weight, height, gender, and activity level
- **Macro Calculator** — Breaks down daily calorie targets into protein, carbohydrate, and fat grams
- **BMR / TDEE Guidance** — Explains the science behind Basal Metabolic Rate and Total Daily Energy Expenditure
- **Blog** — Articles on calorie deficit, Indian foods for muscle gain, BMR vs TDEE, and more
- **FAQ** — Common questions about calorie and macro tracking
- Dark mode support via `next-themes`
- SEO-optimized with sitemap and structured meta tags

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 16 (App Router) |
| UI Library | React 19 |
| Styling | Tailwind CSS v4 |
| Language | TypeScript |
| Icons | Lucide React |
| Theming | next-themes |
| Deployment | Vercel |

## Local Development

```bash
git clone https://github.com/BharathLakkoju/calcalorie
cd calcalorie
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Route | Feature |
|-------|---------|
| `/` | Home — calorie calculator |
| `/macro-calculator` | Macro breakdown tool |
| `/blog` | Nutrition blog |
| `/faq` | Frequently asked questions |
| `/privacy` | Privacy policy |
| `/disclaimer` | Medical disclaimer |

## License

MIT
