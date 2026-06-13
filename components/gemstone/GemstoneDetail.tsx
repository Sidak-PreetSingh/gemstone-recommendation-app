import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { GemstoneCard } from './GemstoneCard';
import {
  formatBudget,
  formatChakra,
  formatIntention,
  formatZodiac,
  getGemstoneGradient,
} from '@/lib/utils';
import { getRelatedGemstones } from '@/data/gemstones';
import type { Gemstone } from '@/types/gemstone';

interface GemstoneDetailProps {
  gemstone: Gemstone;
  isLoggedIn?: boolean;
}

export function GemstoneDetail({ gemstone, isLoggedIn }: GemstoneDetailProps) {
  const gradient = getGemstoneGradient(gemstone.colors);
  const related = getRelatedGemstones(gemstone);

  return (
    <div className="space-y-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className={`aspect-square rounded-2xl bg-gradient-to-br ${gradient} shadow-2xl shadow-purple-900/30`} />
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-white">{gemstone.name}</h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">{gemstone.description}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoBlock label="Hardness" value={`${gemstone.hardness} Mohs`} />
            <InfoBlock label="Origin" value={gemstone.origin} />
            <InfoBlock label="Price Range" value={formatBudget(gemstone.price_range)} />
          </div>

          <TagSection label="Properties" tags={gemstone.properties} />
          <TagSection
            label="Zodiac Signs"
            tags={gemstone.zodiac_signs.map(formatZodiac)}
          />
          <TagSection
            label="Chakras"
            tags={gemstone.chakras.map(formatChakra)}
          />
          <TagSection
            label="Intentions"
            tags={gemstone.intentions.map(formatIntention)}
          />
          <TagSection label="Colors" tags={gemstone.colors} />

          {isLoggedIn && (
            <Button className="bg-purple-700 hover:bg-purple-600">
              Add to my collection
            </Button>
          )}
        </div>
      </div>

      <section>
        <h2 className="mb-6 text-2xl font-semibold text-white">Related Gemstones</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((g) => (
            <GemstoneCard key={g.id} gemstone={g} />
          ))}
        </div>
      </section>

      <div className="text-center">
        <Button asChild variant="outline" className="border-slate-700">
          <Link href="/catalog">← Back to Catalog</Link>
        </Button>
      </div>
    </div>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <Card className="border-slate-800 bg-slate-900/50">
      <CardContent className="p-4">
        <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
        <p className="mt-1 font-medium text-white">{value}</p>
      </CardContent>
    </Card>
  );
}

function TagSection({ label, tags }: { label: string; tags: string[] }) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-slate-400">{label}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} className="bg-purple-900/40 text-purple-200">
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  );
}
