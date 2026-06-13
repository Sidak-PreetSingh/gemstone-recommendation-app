import { GemstoneCard } from './GemstoneCard';
import type { Gemstone } from '@/types/gemstone';

interface GemstoneGridProps {
  gemstones: Gemstone[];
  emptyMessage?: string;
}

export function GemstoneGrid({
  gemstones,
  emptyMessage = 'No gemstones match your filters.',
}: GemstoneGridProps) {
  if (gemstones.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/30 py-16 text-center text-slate-400">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {gemstones.map((gemstone) => (
        <GemstoneCard key={gemstone.id} gemstone={gemstone} />
      ))}
    </div>
  );
}
