# 🚀 SEOInsight AI

> AI-powered SEO Intelligence Platform for Website Auditing, Keyword Tracking, and Competitor Analysis.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-green?logo=node.js)
![Express](https://img.shields.io/badge/Express-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-green?logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?logo=tailwindcss)
![Browserbase](https://img.shields.io/badge/Browserbase-Playwright-purple)
![Gemini AI](https://img.shields.io/badge/Gemini-AI-orange)

---

## 📌 Overview

SEOInsight AI is a full-stack AI-powered SEO analytics platform that helps users audit websites, monitor Google keyword rankings, analyze competitors, and track historical SEO performance.

Instead of relying on static reports, SEOInsight AI combines browser automation with AI to generate actionable SEO insights.

## 🚀 Highlights

- 🤖 AI-powered SEO audits using Google Gemini
- 🔍 Google SERP scraping with Browserbase + Playwright
- 📈 Historical keyword ranking graphs
- 🏆 Competitor tracking
- 🔄 Automatic keyword refresh scheduler
- 🌗 Light & Dark mode
- 🔐 JWT Authentication
- 📱 Fully responsive UI

---

# ✨ Features

## 🔍 AI SEO Website Analysis

Analyze any website using AI.

The platform automatically extracts:

- Meta Title
- Meta Description
- Canonical URL
- Robots Meta
- Open Graph Tags
- Twitter Cards
- Charset
- Viewport
- Heading Structure
- Internal Links
- External Links
- Image Alt Text
- Page Size
- Page Load Time
- Word Count

The extracted data is analyzed using Google Gemini AI to generate a complete SEO report.

---

## 🤖 AI Generated SEO Report

Every audit includes:

- Overall SEO Score
- SEO Score
- Performance Score
- Accessibility Score
- Best Practices Score

AI also generates:

- Critical Issues
- Warnings
- Recommendations
- Keyword Extraction
- Keyword Density

---

## 📈 Keyword Rank Tracking

Track your website's Google rankings over time.

Features include:

- Current Position
- Best Position
- Position Change
- Google Search Page
- Historical Rank Timeline
- Automatic Scheduled Refresh
- Competitor Monitoring
- Ranking History

---

## 📊 Historical Rank Graphs

Visualize ranking improvements over time.

Track:

- Today
- Yesterday
- Previous Rankings
- Ranking Trends

Interactive charts allow users to monitor long-term SEO performance.

---

## 🏆 Competitor Tracking

Automatically collects top competing websites ranking for the same keyword.

Displays:

- Competitor URL
- Position
- Domain
- Title
- Snippet

---

## 🔄 Automatic Keyword Refresh

SEOInsight AI automatically refreshes tracked keyword rankings on a scheduled basis.

Features include:

- Automatic scheduled rank updates
- Configurable refresh interval
- Preserves complete ranking history
- Updates competitor rankings
- Calculates position changes
- Maintains historical trend data

> **Note:** The default schedule is configured for monthly refreshes to stay within the Browserbase free-tier usage limits. The refresh frequency can be adjusted for production deployments.

## 🌗 Light & Dark Mode

Beautiful responsive UI with:

- Light Theme
- Dark Theme
- Smooth Theme Switching

---

## 🔐 Authentication

Secure JWT Authentication.

Includes:

- Registration
- Login
- Refresh Token
- Logout
- Protected Routes

---

## 📱 Fully Responsive

Optimized for:

- Desktop
- Tablet
- Mobile

---

# 🛠 Tech Stack

## Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React
- Recharts
- Axios

---

## Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- Cookie Parser
- CORS
- Node Cron (Scheduled Keyword Refresh)

---

## AI

- Google Gemini API

Used for:

- SEO Analysis
- Keyword Extraction
- Recommendations
- Issue Detection

---

## Browser Automation

- Browserbase
- Playwright

Used for:

- Website Scraping
- Google Search Automation
- Keyword Ranking Detection
- Competitor Collection

---

# ⚙️ System Architecture

```
                User

                  │

                  ▼

      React + TypeScript Frontend

                  │

             REST API

                  ▼

          Express Backend
        ┌────────┴────────┐
        ▼                 ▼

 Browserbase         MongoDB Atlas

        │                 ▲
        ▼                 │

 Playwright        Node Cron Scheduler

        │                 │
        └────────┬────────┘
                 ▼

          Keyword Tracking

                 ▼

        Google Gemini AI

                 ▼

          AI SEO Reports

```

---

# 📂 Project Structure

```
client/

    src/

        components/

        pages/

        hooks/

        context/

        api/

        assets/

server/

    controllers/

    models/

    routes/

    middleware/

    services/

    config/

    cron/

```

---

# 🚀 Installation

Clone repository

```bash
git clone https://github.com/yourusername/SEOInsight-AI.git
```

Frontend

```bash
cd client

npm install

npm run dev
```

Backend

```bash
cd server

npm install

npm run dev
```

---

# 🔑 Environment Variables

Backend

```env
MONGODB_URI=

JWT_SECRET=

REFRESH_SECRET=

GEMINI_API_KEY=

BROWSERBASE_API_KEY=

BROWSERBASE_PROJECT_ID=
```

Frontend

```env
VITE_API_URL=
```

---

# 📸 Screenshots

![alt text](image.png) --Landing Page
![alt text](image-2.png) --SEO Report
![alt text](image-3.png) --Dashboard
![alt text](image-4.png) --keyword tracking
![alt text](image-5.png) --Histroy
![alt text](image-6.png) --Graph and Competitors
---

# 🎯 Future Improvements

- Scheduled Keyword Refresh
- PDF SEO Reports
- Email Notifications
- Multi-language SEO Analysis
- Team Collaboration
- Backlink Analysis
- Lighthouse Integration
- AI Chat Assistant
- Sitemap Generator

---

# 📊 Performance

✔ AI SEO Audit

✔ Browser Automation

✔ Historical Analytics

✔ Competitor Tracking

✔ Responsive UI

✔ Secure Authentication

---

# 🤝 Contributing

Contributions are welcome.

Fork the repository and submit a Pull Request.

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Bhanu Partap**

LinkedIn: https://www.linkedin.com/in/bhanu-partap-74ab63311/

GitHub: https://github.com/BhanuPartap75
