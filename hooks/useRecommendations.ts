'use client';

import { useCallback, useState } from 'react';
import { createClient, isClientConfigured } from '@/lib/supabase/client';
import type { QuizFormData } from '@/types/quiz';
import type { RecommendationResponse } from '@/types/recommendation';

const RESULTS_KEY = 'gemstone-quiz-results';

export function useRecommendations() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<RecommendationResponse | null>(null);
  const [source, setSource] = useState<'ai' | 'fallback' | null>(null);

  const fetchRecommendations = useCallback(async (quizData: QuizFormData) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quizData),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? 'Failed to get recommendations');
      }

      const data = await res.json();
      setResults(data.recommendations);
      setSource(data.source);
      sessionStorage.setItem(
        RESULTS_KEY,
        JSON.stringify({ quizData, results: data.recommendations, source: data.source })
      );
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const loadStoredResults = useCallback(() => {
    try {
      const stored = sessionStorage.getItem(RESULTS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setResults(parsed.results);
        setSource(parsed.source);
        return parsed;
      }
    } catch {
      // ignore
    }
    return null;
  }, []);

  const saveResults = useCallback(
    async (quizData: QuizFormData, recommendations: RecommendationResponse) => {
      if (!isClientConfigured()) {
        throw new Error('Supabase is not configured');
      }
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error('You must be logged in to save results');
      }

      const { error: saveError } = await supabase.from('recommendations').insert({
        user_id: user.id,
        quiz_input: quizData,
        recommended_gemstones: recommendations,
        ai_explanation: recommendations.overall_message,
      });

      if (saveError) throw new Error(saveError.message);
    },
    []
  );

  return {
    loading,
    error,
    results,
    source,
    fetchRecommendations,
    loadStoredResults,
    saveResults,
  };
}

export function getStoredQuizResults() {
  if (typeof window === 'undefined') return null;
  try {
    const stored = sessionStorage.getItem(RESULTS_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}
