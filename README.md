# ForecastAI — Universal Demand Forecasting App

A clean, minimalist demand forecasting web app built with React, Vite, Tailwind CSS, and Recharts. Supports any retail, e-commerce, or small business CSV dataset, plus optional direct **Google Gemini** AI integration.

## Features
- **Universal Datasets:** Switch between Retail Store DB, E-Commerce Brand DB, Walmart Historical Benchmark DB, or upload your own `.csv` file.
- **Model Comparison:** Compare XGBoost, Random Forest, Decision Tree, Linear Regression, and Baseline models.
- **What-If Simulator:** Adjust promo/markdowns, holidays, shipping/fuel costs, CPI, unemployment, and temperature in real time.
- **Direct Gemini AI Assistant:** Press `⌘K` (or `Ctrl+K`) anywhere to ask Gemini about your active forecast. Enter your own Gemini API key in Settings (stored locally in your browser).

## Local Development
```bash
npm install
npm run dev
```

## Build for Production (Cloudflare Pages / Vercel / Netlify)
- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
