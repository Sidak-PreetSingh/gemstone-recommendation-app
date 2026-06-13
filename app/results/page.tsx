'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Copy, RefreshCw, Save, Share2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { RecommendationList } from '@/components/recommendation/RecommendationList';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { createClient, isClientConfigured } from '@/lib/supabase/client';
import { getStoredQuizResults } from '@/hooks/useRecommendations';
import type { QuizFormData } from '@/types/quiz';
import type { RecommendationResponse } from '@/types/recommendation';

export default function ResultsPage() {
  const router = useRouter();
  const [data, setData] = useState<{
    quizData: QuizFormData;
    results: RecommendationResponse;
    source: 'ai' | 'fallback';
  } | null>(null);
  const [user, setUser] = useState<{ id: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const stored = getStoredQuizResults();
    if (!stored) {
      router.replace('/quiz');
      return;
    }
    setData(stored);

    const supabase = isClientConfigured() ? createClient() : null;
    if (supabase) {
      supabase.auth.getUser().then(({ data: authData }) => {
        if (authData.user) setUser({ id: authData.user.id });
      });
    }
  }, [router]);

  const handleSave = async () => {
    if (!data) return;
    if (!user) {
      toast.error('Please log in to save your results');
      router.push('/login?redirect=/results');
      return;
    }

    setSaving(true);
    try {
      if (!isClientConfigured()) {
        throw new Error('Supabase is not configured. Add credentials to .env.local');
      }
      const supabase = createClient();
      const { error } = await supabase.from('recommendations').insert({
        user_id: user.id,
        quiz_input: data.quizData,
        recommended_gemstones: data.results,
        ai_explanation: data.results.overall_message,
      });
      if (error) throw error;
      toast.success('Results saved to your history!');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save results');
    } finally {
      setSaving(false);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: 'My Gemstone Recommendations', url });
    } else {
      await navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard!');
    }
  };

  if (!data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <LoadingSpinner label="Loading your recommendations..." />
      </div>
    );
  }

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">Your Gemstone Matches</h1>
          <p className="mt-3 text-slate-400">
            {data.source === 'ai'
              ? 'Personalized recommendations powered by AI'
              : 'Recommendations based on your profile (AI unavailable — using smart matching)'}
          </p>
        </div>

        <div className="mt-10">
          <RecommendationList data={data.results} />
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button onClick={handleSave} disabled={saving} className="bg-purple-700 hover:bg-purple-600">
            <Save className="mr-2 h-4 w-4" />
            {saving ? 'Saving...' : 'Save Results'}
          </Button>
          <Button variant="outline" onClick={handleShare} className="border-slate-700">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button variant="outline" onClick={() => router.push('/quiz')} className="border-slate-700">
            <RefreshCw className="mr-2 h-4 w-4" />
            Take Quiz Again
          </Button>
          <Button variant="ghost" onClick={() => navigator.clipboard.writeText(data.results.overall_message).then(() => toast.success('Copied!'))}>
            <Copy className="mr-2 h-4 w-4" />
            Copy Summary
          </Button>
        </div>

        {!user && (
          <p className="mt-6 text-center text-sm text-slate-500">
            <Link href="/login" className="text-amber-400 hover:underline">Log in</Link> to save your results to history.
          </p>
        )}
      </div>
    </div>
  );
}
