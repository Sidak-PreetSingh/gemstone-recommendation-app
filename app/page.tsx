import Link from 'next/link';
import { ArrowRight, Gem, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GemstoneCard } from '@/components/gemstone/GemstoneCard';
import { gemstones } from '@/data/gemstones';

export const metadata = {
  title: 'Discover Your Perfect Gemstone',
  description: 'Take our guided quiz and receive AI-powered gemstone recommendations tailored to your cosmic profile.',
};

const featured = gemstones.slice(0, 4);

const steps = [
  {
    icon: Sparkles,
    title: 'Take the Quiz',
    description: 'Answer questions about your birth details, intentions, and chakra needs.',
  },
  {
    icon: Star,
    title: 'Get AI Recommendations',
    description: 'Receive 3–5 personalized gemstone matches with detailed explanations.',
  },
  {
    icon: Gem,
    title: 'Explore Gemstones',
    description: 'Browse our catalog of 20+ gemstones and learn about their properties.',
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-slate-950 to-slate-950" />
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Discover Your{' '}
            <span className="bg-gradient-to-r from-purple-400 to-amber-400 bg-clip-text text-transparent">
              Perfect Gemstone
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            Unlock the healing power of crystals with AI-powered recommendations tailored to your
            zodiac sign, chakra needs, and personal intentions.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-purple-700 px-8 hover:bg-purple-600">
              <Link href="/quiz">
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-slate-700">
              <Link href="/catalog">Browse Catalog</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-800 bg-slate-900/30 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-2xl font-semibold text-white">How It Works</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-center transition-transform hover:scale-[1.02]"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-900/50">
                  <step.icon className="h-6 w-6 text-amber-400" />
                </div>
                <span className="mt-4 block text-sm font-medium text-purple-400">Step {i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">Featured Gemstones</h2>
            <Link href="/catalog" className="text-sm text-amber-400 hover:underline">
              View all →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((gem) => (
              <GemstoneCard key={gem.id} gemstone={gem} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
