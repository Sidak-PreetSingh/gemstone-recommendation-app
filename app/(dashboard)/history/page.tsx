'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { createClient, isClientConfigured } from '@/lib/supabase/client';
import { formatZodiac } from '@/lib/utils';
import type { SavedRecommendation } from '@/types/recommendation';
import type { QuizFormData } from '@/types/quiz';

export default function HistoryPage() {
  const [history, setHistory] = useState<SavedRecommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    if (!isClientConfigured()) {
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();
    const { data, error } = await supabase
      .from('recommendations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      toast.error('Failed to load history');
    } else {
      setHistory((data ?? []) as SavedRecommendation[]);
    }
    } catch {
      toast.error('Failed to load history');
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!isClientConfigured()) return;
    setDeleting(id);
    try {
      const supabase = createClient();
    const { error } = await supabase.from('recommendations').delete().eq('id', id);

    if (error) {
      toast.error('Failed to delete entry');
    } else {
      setHistory((prev) => prev.filter((h) => h.id !== id));
      toast.success('Entry deleted');
    }
    } catch {
      toast.error('Failed to delete entry');
    }
    setDeleting(null);
  };

  if (loading) {
    return <LoadingSpinner className="py-20" label="Loading history..." />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Recommendation History</h1>
        <p className="mt-1 text-slate-400">View and manage your past gemstone recommendations.</p>
      </div>

      {history.length === 0 ? (
        <Card className="border-slate-800 bg-slate-900/50">
          <CardContent className="py-12 text-center text-slate-400">
            <p>No history yet. Take the quiz and save your results!</p>
            <Button asChild className="mt-4 bg-purple-700 hover:bg-purple-600">
              <Link href="/quiz">Take the Quiz</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {history.map((entry) => {
            const quiz = entry.quiz_input as QuizFormData;
            const recs = entry.recommended_gemstones?.recommendations ?? [];
            return (
              <Card key={entry.id} className="border-slate-800 bg-slate-900/50">
                <CardHeader className="flex flex-row items-start justify-between">
                  <div>
                    <CardTitle className="text-lg text-white">
                      {new Date(entry.created_at).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </CardTitle>
                    <p className="mt-1 text-sm text-slate-400">
                      {formatZodiac(quiz.zodiac_sign)} · {quiz.intentions?.length ?? 0} intentions
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(entry.id)}
                    disabled={deleting === entry.id}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-slate-300">{entry.ai_explanation}</p>
                  <div className="flex flex-wrap gap-2">
                    {recs.map((r) => (
                      <span
                        key={r.gemstone_name}
                        className="rounded-full bg-purple-900/40 px-3 py-1 text-xs text-purple-200"
                      >
                        {r.gemstone_name} ({r.compatibility_score}/10)
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
