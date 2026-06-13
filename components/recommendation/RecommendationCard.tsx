import Link from 'next/link';
import { Sparkles, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getGemstoneByName } from '@/data/gemstones';
import { slugify } from '@/lib/utils';
import type { AIRecommendation } from '@/types/recommendation';

interface RecommendationCardProps {
  recommendation: AIRecommendation;
  index: number;
}

export function RecommendationCard({ recommendation, index }: RecommendationCardProps) {
  const gemstone = getGemstoneByName(recommendation.gemstone_name);
  const slug = gemstone?.slug ?? slugify(recommendation.gemstone_name);
  const score = Math.min(10, Math.max(1, recommendation.compatibility_score));

  return (
    <Card className="overflow-hidden border-slate-800 bg-slate-900/50 transition-all hover:border-purple-700/50 hover:shadow-lg hover:shadow-purple-900/20">
      <CardHeader className="border-b border-slate-800 bg-gradient-to-r from-purple-900/30 to-transparent">
        <div className="flex items-start justify-between">
          <div>
            <Badge className="mb-2 bg-amber-500/20 text-amber-400">
              #{index + 1} Match
            </Badge>
            <CardTitle className="text-xl text-white">{recommendation.gemstone_name}</CardTitle>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-slate-800 px-3 py-1">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-amber-400">{score}/10</span>
          </div>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-purple-600 to-amber-500 transition-all"
            style={{ width: `${score * 10}%` }}
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        <div>
          <h4 className="mb-1 flex items-center gap-2 text-sm font-semibold text-purple-300">
            <Sparkles className="h-4 w-4" />
            Why this stone
          </h4>
          <p className="text-sm leading-relaxed text-slate-300">{recommendation.personal_reason}</p>
        </div>
        <div>
          <h4 className="mb-1 text-sm font-semibold text-purple-300">How to use it</h4>
          <p className="text-sm leading-relaxed text-slate-300">{recommendation.usage_guidance}</p>
        </div>
        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
          <p className="text-sm italic text-amber-200/90">&ldquo;{recommendation.brief_affirmation}&rdquo;</p>
        </div>
        <Button asChild variant="outline" className="w-full border-purple-700/50 hover:bg-purple-900/30">
          <Link href={`/catalog/${slug}`}>Learn more about {recommendation.gemstone_name}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
