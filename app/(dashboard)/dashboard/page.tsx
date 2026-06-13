import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { createClientIfConfigured } from '@/lib/supabase/server';
import { formatZodiac } from '@/lib/utils';
import type { SavedRecommendation } from '@/types/recommendation';
import type { QuizFormData } from '@/types/quiz';

export const metadata = {
  title: 'Dashboard',
  description: 'Your gemstone recommendation dashboard.',
};

export default async function DashboardPage() {
  const supabase = await createClientIfConfigured();

  let user: { email?: string; created_at?: string } | null = null;
  let recent: SavedRecommendation[] = [];
  let totalCount = 0;
  const supabaseConfigured = !!supabase;

  if (supabase) {
    const { data: authData } = await supabase.auth.getUser();
    user = authData.user;

    const [{ data: recommendations }, { count }] = await Promise.all([
      supabase
        .from('recommendations')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5),
      supabase.from('recommendations').select('*', { count: 'exact', head: true }),
    ]);

    recent = (recommendations ?? []) as SavedRecommendation[];
    totalCount = count ?? 0;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="mt-1 text-slate-400">
          {user?.email ? `Welcome back, ${user.email}` : 'Welcome to your dashboard'}
        </p>
      </div>

      {!supabaseConfigured && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
          Supabase is not configured. Add your credentials to <code className="text-amber-100">.env.local</code> to enable auth and saved recommendations.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Recommendations" value={String(totalCount)} />
        <StatCard label="Account Status" value={user ? 'Active' : 'Guest'} />
        <StatCard
          label="Member Since"
          value={user?.created_at ? new Date(user.created_at).toLocaleDateString() : '—'}
        />
      </div>

      <Card className="border-slate-800 bg-slate-900/50">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-white">Recent Recommendations</CardTitle>
          <Button asChild size="sm" className="bg-purple-700 hover:bg-purple-600">
            <Link href="/quiz">
              <Sparkles className="mr-2 h-4 w-4" />
              New Quiz
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {recent.length === 0 ? (
            <div className="py-8 text-center text-slate-400">
              <p>No saved recommendations yet.</p>
              <Button asChild className="mt-4 bg-amber-500 text-slate-950 hover:bg-amber-400">
                <Link href="/quiz">Take the Quiz</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {recent.map((rec) => {
                const quiz = rec.quiz_input as QuizFormData;
                const topGem =
                  rec.recommended_gemstones?.recommendations?.[0]?.gemstone_name ?? 'Gemstones';
                return (
                  <Link
                    key={rec.id}
                    href="/history"
                    className="flex items-center justify-between rounded-lg border border-slate-800 p-4 transition-colors hover:border-purple-700/50"
                  >
                    <div>
                      <p className="font-medium text-white">{topGem} + more</p>
                      <p className="text-sm text-slate-400">
                        {formatZodiac(quiz.zodiac_sign)} ·{' '}
                        {new Date(rec.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="text-sm text-amber-400">View →</span>
                  </Link>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card className="border-slate-800 bg-slate-900/50">
      <CardContent className="p-4">
        <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
        <p className="mt-1 text-xl font-semibold text-white">{value}</p>
      </CardContent>
    </Card>
  );
}
