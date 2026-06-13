'use client';

import { useCallback, useEffect, useState } from 'react';
import type { QuizFormData } from '@/types/quiz';

const STORAGE_KEY = 'gemstone-quiz-progress';
const TOTAL_STEPS = 6;

const defaultValues: Partial<QuizFormData> = {
  intentions: [],
  chakras: [],
  usage: [],
};

export function useQuiz() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<QuizFormData>>(defaultValues);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          step: number;
          formData: Partial<QuizFormData>;
        };
        setStep(parsed.step ?? 1);
        setFormData({ ...defaultValues, ...parsed.formData });
      }
    } catch {
      // ignore corrupt storage
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ step, formData })
    );
  }, [step, formData, isHydrated]);

  const updateFormData = useCallback((data: Partial<QuizFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  }, []);

  const nextStep = useCallback(() => {
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }, []);

  const prevStep = useCallback(() => {
    setStep((s) => Math.max(s - 1, 1));
  }, []);

  const goToStep = useCallback((s: number) => {
    setStep(Math.max(1, Math.min(s, TOTAL_STEPS)));
  }, []);

  const resetQuiz = useCallback(() => {
    setStep(1);
    setFormData(defaultValues);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    step,
    totalSteps: TOTAL_STEPS,
    formData,
    isHydrated,
    updateFormData,
    nextStep,
    prevStep,
    goToStep,
    resetQuiz,
  };
}
