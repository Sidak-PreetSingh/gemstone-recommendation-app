import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getGemstoneGradient } from '@/lib/utils';
import type { Gemstone } from '@/types/gemstone';

interface GemstoneCardProps {
  gemstone: Gemstone;
}

export function GemstoneCard({ gemstone }: GemstoneCardProps) {
  const gradient = getGemstoneGradient(gemstone.colors);

  return (
    <Link href={`/catalog/${gemstone.slug}`}>
      <Card className="group h-full overflow-hidden border-slate-800 bg-slate-900/50 transition-all duration-300 hover:scale-[1.02] hover:border-purple-700/50 hover:shadow-lg hover:shadow-purple-900/20">
        <div className={`h-36 bg-gradient-to-br ${gradient} opacity-90 transition-opacity group-hover:opacity-100`} />
        <CardHeader className="pb-2">
          <CardTitle className="text-lg text-white">{gemstone.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-2 text-sm text-slate-400">{gemstone.description}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {gemstone.properties.slice(0, 3).map((prop) => (
              <Badge
                key={prop}
                variant="secondary"
                className="bg-purple-900/40 text-purple-200 text-xs"
              >
                {prop}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
