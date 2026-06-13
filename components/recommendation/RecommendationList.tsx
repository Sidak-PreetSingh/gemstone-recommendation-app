import { RecommendationCard } from './RecommendationCard';
import type { RecommendationResponse } from '@/types/recommendation';

interface RecommendationListProps {
  data: RecommendationResponse;
}

export function RecommendationList({ data }: RecommendationListProps) {
  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-purple-800/40 bg-gradient-to-br from-purple-900/20 to-slate-900/50 p-6 text-center">
        <p className="text-lg leading-relaxed text-slate-200">{data.overall_message}</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {data.recommendations.map((rec, index) => (
          <RecommendationCard key={`${rec.gemstone_name}-${index}`} recommendation={rec} index={index} />
        ))}
      </div>
    </div>
  );
}
