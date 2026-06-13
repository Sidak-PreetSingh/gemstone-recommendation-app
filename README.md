# Gemstone Recommendation App

A full-stack web application that recommends gemstones to users based on their birth details, intentions, zodiac sign, chakra needs, and personal preferences — powered by AI.

**Live Demo:** [https://gemstone-app.vercel.app](https://gemstone-app.vercel.app)

## Screenshots

> Add screenshots of the landing page, quiz flow, results page, and catalog here.

## Features

- **Guided 6-step quiz** with zodiac auto-calculation, chakra selector, and localStorage progress saving
- **AI-powered recommendations** via OpenAI GPT-4o-mini with rule-based fallback
- **Gemstone catalog** with 20+ crystals, search, and multi-filter support
- **Detailed gemstone pages** with properties, zodiac/chakra compatibility, and related stones
- **User authentication** via Supabase Auth (signup, login, logout)
- **Recommendation history** — save, view, and delete past results
- **Responsive design** with purple/gold theme, gradient cards, and Framer Motion transitions
- **SEO metadata** on all major pages

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Database & Auth | Supabase (PostgreSQL + Auth) |
| AI | OpenAI API (gpt-4o-mini) |
| Styling | Tailwind CSS + shadcn/ui |
| Forms | React Hook Form + Zod |
| State | Zustand-ready hooks + localStorage |
| Deployment | Vercel |

## Local Setup

### 1. Clone and install

```bash
git clone <your-repo-url>
cd gemstone-app
npm install
```

### 2. Environment variables

Copy the example env file and fill in your keys:

```bash
cp .env.local.example .env.local
```

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (optional for admin) |
| `OPENAI_API_KEY` | OpenAI API key for AI recommendations |
| `NEXT_PUBLIC_APP_URL` | App URL (`http://localhost:3000` for local dev) |

> **Note:** The app works without OpenAI (uses rule-based fallback) and without Supabase (auth/history disabled) for local exploration.

### 3. Supabase setup

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run `supabase/schema.sql`
3. Enable **Email** auth under Authentication → Providers
4. Copy your project URL and anon key to `.env.local`

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Build for production

```bash
npm run build
npm start
```

## Deployment to Vercel

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `OPENAI_API_KEY`
   - `NEXT_PUBLIC_APP_URL` (your Vercel domain)
4. Deploy — `vercel.json` is pre-configured with Mumbai region (`bom1`)

## Project Structure

```
gemstone-app/
├── app/                    # Next.js App Router pages & API routes
│   ├── (auth)/             # Login & signup
│   ├── (dashboard)/        # Dashboard & history
│   ├── api/                # recommend & gemstones endpoints
│   ├── catalog/            # Catalog & detail pages
│   ├── quiz/               # Multi-step quiz
│   └── results/            # AI recommendation results
├── components/             # UI, quiz, gemstone, layout components
├── data/                   # Gemstone seed data (20 stones)
├── hooks/                  # useQuiz, useRecommendations
├── lib/                    # Supabase, OpenAI, validations, utils
├── types/                  # TypeScript interfaces
└── supabase/               # Database schema SQL
```

## License

MIT
