# Project Notes — Gemstone Recommendation App

## 1. Tech Stack Choices

### Next.js 14 (App Router)
Chosen for its file-based routing, server components, API routes, and first-class Vercel deployment. App Router enables SEO-friendly server-rendered pages (catalog detail, dashboard) while keeping interactive forms as client components.

### Supabase
Provides PostgreSQL database, Row Level Security, and authentication in a single platform — eliminating the need for a separate auth provider. RLS policies ensure users can only access their own recommendation history.

### OpenAI (GPT-4o-mini)
Selected for cost-effective, fast structured JSON responses. The model handles personalized gemstone reasoning well at lower cost than GPT-4. A rule-based fallback ensures the app remains functional without an API key.

### Tailwind CSS + shadcn/ui
Tailwind enables rapid responsive styling with the project's purple/gold/navy palette. shadcn/ui provides accessible, customizable components (forms, cards, selects) without heavy bundle overhead.

## 2. Architecture Decisions

- **Server vs Client Components**: Catalog detail and dashboard pages are server components for SEO and direct Supabase queries. Quiz, results, catalog filters, and auth forms are client components for interactivity.
- **API Routes**: `/api/recommend` handles AI calls server-side (protecting API keys). `/api/gemstones` serves filtered catalog data.
- **State Management**: Quiz progress persists in `localStorage`; results persist in `sessionStorage`. No global Zustand store was needed — hooks suffice for scoped state.
- **Middleware**: Supabase session refresh and protected route redirects for `/dashboard` and `/history`.
- **Static Generation**: Catalog detail pages use `generateStaticParams` for all 20 gemstone slugs.

## 3. Assumptions Made

- Gemstone data is **static seed data** in `data/gemstones.ts` — not synced to the Supabase `gemstones` table at runtime (the table schema is provided for production seeding).
- AI responses are **trusted** after Zod validation — no human astrologer review.
- No payment or e-commerce integration — price ranges are informational only.
- "Add to collection" on detail pages is a UI placeholder for future feature.
- Users have JavaScript enabled (client-side quiz and filters).

## 4. Challenges Faced

- **Multi-step form state**: Synchronizing React Hook Form with localStorage-backed quiz progress required careful hydration handling to avoid SSR mismatches.
- **AI response reliability**: OpenAI occasionally returns malformed JSON — mitigated with Zod validation and automatic fallback to rule-based scoring.
- **RLS policies**: Ensuring insert/select/delete policies cover all user operations without exposing other users' data.
- **Zodiac calculation**: Edge cases around cusp dates (e.g., March 21 Aries boundary) handled with explicit date-range logic.
- **Supabase optional mode**: App must build and run locally without configured credentials for demo/review purposes.

## 5. Future Improvements

- **Image upload** for gemstones with Supabase Storage
- **Expert astrologer review mode** — human-verified recommendations alongside AI
- **Mobile app** (React Native) sharing the same Supabase backend
- **Gemstone e-commerce** integration with cart and checkout
- **Personalized user profiles** with full birth chart integration (time/place of birth)
- **Recommendation caching** to reduce OpenAI API costs for similar quiz profiles
- **Seed Supabase gemstones table** from `data/gemstones.ts` via migration script
- **Email notifications** when new recommendations are saved
