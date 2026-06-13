'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { QuizProgress } from './QuizProgress';
import { QuizStep } from './QuizStep';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { ErrorMessage } from '@/components/shared/ErrorMessage';
import { useQuiz } from '@/hooks/useQuiz';
import { useRecommendations } from '@/hooks/useRecommendations';
import { quizSchema, type QuizSchema } from '@/lib/validations/quiz';
import {
  formatBudget,
  formatChakra,
  formatElement,
  formatExperience,
  formatIntention,
  formatUsage,
  formatZodiac,
  getZodiacFromDate,
} from '@/lib/utils';
import {
  BUDGET_OPTIONS,
  CHAKRA_OPTIONS,
  ELEMENT_OPTIONS,
  EXPERIENCE_OPTIONS,
  INTENTION_OPTIONS,
  USAGE_OPTIONS,
  ZODIAC_OPTIONS,
  type Chakra,
  type Intention,
  type UsageType,
} from '@/types/quiz';

export function QuizForm() {
  const router = useRouter();
  const {
    step,
    totalSteps,
    formData,
    isHydrated,
    updateFormData,
    nextStep,
    prevStep,
  } = useQuiz();
  const { loading, error, fetchRecommendations } = useRecommendations();

  const form = useForm<QuizSchema>({
    resolver: zodResolver(quizSchema),
    defaultValues: {
      intentions: [],
      chakras: [],
      usage: [],
      experience: 'beginner',
      budget: '20_50',
      zodiac_sign: 'aries',
      element: 'earth',
      ...formData,
    },
  });

  useEffect(() => {
    if (isHydrated && formData) {
      form.reset({
        intentions: [],
        chakras: [],
        usage: [],
        experience: 'beginner',
        budget: '20_50',
        zodiac_sign: 'aries',
        element: 'earth',
        ...formData,
      });
    }
  }, [isHydrated, formData, form]);

  const dob = form.watch('date_of_birth');
  useEffect(() => {
    if (dob) {
      const sign = getZodiacFromDate(dob);
      form.setValue('zodiac_sign', sign);
      updateFormData({ zodiac_sign: sign, date_of_birth: dob });
    }
  }, [dob, form, updateFormData]);

  const validateStep = async (): Promise<boolean> => {
    const fieldsByStep: Record<number, (keyof QuizSchema)[]> = {
      1: ['name', 'date_of_birth', 'gender'],
      2: ['zodiac_sign', 'element'],
      3: ['intentions'],
      4: ['chakras'],
      5: ['usage', 'experience', 'budget'],
    };

    const fields = fieldsByStep[step];
    if (!fields) return true;

    const result = await form.trigger(fields);
    if (result) {
      const values = form.getValues();
      updateFormData(values);
    }
    return result;
  };

  const handleNext = async () => {
    const valid = await validateStep();
    if (valid) nextStep();
  };

  const handleSubmit = async () => {
    const valid = await form.trigger();
    if (!valid) return;

    const data = form.getValues();
    updateFormData(data);

    try {
      await fetchRecommendations(data);
      router.push('/results');
    } catch {
      // error handled in hook
    }
  };

  const toggleArrayValue = <T extends string>(
    field: 'intentions' | 'chakras' | 'usage',
    value: T,
    max?: number
  ) => {
    const current = form.getValues(field) as T[];
    const exists = current.includes(value);
    let updated: T[];

    if (exists) {
      updated = current.filter((v) => v !== value);
    } else {
      if (max && current.length >= max) return;
      updated = [...current, value];
    }

    form.setValue(field, updated as QuizSchema[typeof field], { shouldValidate: true });
  };

  if (!isHydrated) {
    return <LoadingSpinner className="py-20" label="Loading quiz..." />;
  }

  return (
    <div className="mx-auto max-w-2xl">
      <QuizProgress step={step} totalSteps={totalSteps} />

      {error && <ErrorMessage message={error} className="mb-6" />}

      <form onSubmit={(e) => e.preventDefault()}>
        {step === 1 && (
          <QuizStep title="Basic Info" description="Tell us a little about yourself (all optional except we'll use your birth date for zodiac).">
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Name (optional)</Label>
                <Input id="name" {...form.register('name')} placeholder="Your name" className="mt-1.5 bg-slate-900 border-slate-700" />
              </div>
              <div>
                <Label htmlFor="dob">Date of Birth</Label>
                <Input id="dob" type="date" {...form.register('date_of_birth')} className="mt-1.5 bg-slate-900 border-slate-700" />
              </div>
              <div>
                <Label>Gender (optional)</Label>
                <Select
                  value={form.watch('gender') ?? ''}
                  onValueChange={(v) => form.setValue('gender', v as QuizSchema['gender'])}
                >
                  <SelectTrigger className="mt-1.5 bg-slate-900 border-slate-700">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="non_binary">Non-binary</SelectItem>
                    <SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </QuizStep>
        )}

        {step === 2 && (
          <QuizStep title="Zodiac & Element" description="We've calculated your zodiac from your birth date. Confirm or adjust.">
            <div className="space-y-4">
              {dob && (
                <div className="rounded-lg border border-purple-800/40 bg-purple-900/20 p-4">
                  <p className="text-sm text-purple-200">
                    Based on your birth date, your sign is{' '}
                    <strong>{formatZodiac(getZodiacFromDate(dob))}</strong>
                  </p>
                </div>
              )}
              <div>
                <Label>Zodiac Sign</Label>
                <Select
                  value={form.watch('zodiac_sign')}
                  onValueChange={(v) => form.setValue('zodiac_sign', v as QuizSchema['zodiac_sign'])}
                >
                  <SelectTrigger className="mt-1.5 bg-slate-900 border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ZODIAC_OPTIONS.map((z) => (
                      <SelectItem key={z.value} value={z.value}>{z.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Dominant Element</Label>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {ELEMENT_OPTIONS.map((el) => (
                    <button
                      key={el.value}
                      type="button"
                      onClick={() => form.setValue('element', el.value)}
                      className={`rounded-lg border p-4 text-left transition-all ${
                        form.watch('element') === el.value
                          ? 'border-amber-500 bg-amber-500/10 text-amber-300'
                          : 'border-slate-700 bg-slate-900/50 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      {el.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </QuizStep>
        )}

        {step === 3 && (
          <QuizStep title="Your Intentions" description="Select up to 3 intentions you'd like to focus on.">
            <div className="grid gap-3 sm:grid-cols-2">
              {INTENTION_OPTIONS.map((option) => {
                const selected = (form.watch('intentions') as Intention[]).includes(option.value);
                return (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-all ${
                      selected
                        ? 'border-purple-500 bg-purple-900/30'
                        : 'border-slate-700 bg-slate-900/50 hover:border-slate-600'
                    }`}
                  >
                    <Checkbox
                      checked={selected}
                      onCheckedChange={() => toggleArrayValue('intentions', option.value, 3)}
                    />
                    <span className="text-sm text-slate-200">{option.label}</span>
                  </label>
                );
              })}
            </div>
            {form.formState.errors.intentions && (
              <p className="text-sm text-red-400">{form.formState.errors.intentions.message}</p>
            )}
          </QuizStep>
        )}

        {step === 4 && (
          <QuizStep title="Chakra Focus" description="Select 1–2 chakras you want to work on.">
            <div className="flex flex-wrap justify-center gap-4">
              {CHAKRA_OPTIONS.map((chakra) => {
                const selected = (form.watch('chakras') as Chakra[]).includes(chakra.value);
                return (
                  <button
                    key={chakra.value}
                    type="button"
                    onClick={() => toggleArrayValue('chakras', chakra.value, 2)}
                    className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition-all ${
                      selected ? 'border-white/50 bg-white/5' : 'border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <div
                      className="h-14 w-14 rounded-full shadow-lg transition-transform hover:scale-110"
                      style={{ backgroundColor: chakra.color }}
                    />
                    <span className="text-xs font-medium text-slate-300">{chakra.label}</span>
                  </button>
                );
              })}
            </div>
            {form.formState.errors.chakras && (
              <p className="text-center text-sm text-red-400">{form.formState.errors.chakras.message}</p>
            )}
          </QuizStep>
        )}

        {step === 5 && (
          <QuizStep title="Lifestyle" description="How will you use your gemstones?">
            <div className="space-y-6">
              <div>
                <Label>Usage (select all that apply)</Label>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {USAGE_OPTIONS.map((option) => {
                    const selected = (form.watch('usage') as UsageType[]).includes(option.value);
                    return (
                      <label
                        key={option.value}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 ${
                          selected ? 'border-purple-500 bg-purple-900/30' : 'border-slate-700'
                        }`}
                      >
                        <Checkbox
                          checked={selected}
                          onCheckedChange={() => toggleArrayValue('usage', option.value)}
                        />
                        <span className="text-sm text-slate-200">{option.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
              <div>
                <Label>Experience with crystals</Label>
                <Select
                  value={form.watch('experience')}
                  onValueChange={(v) => form.setValue('experience', v as QuizSchema['experience'])}
                >
                  <SelectTrigger className="mt-1.5 bg-slate-900 border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {EXPERIENCE_OPTIONS.map((e) => (
                      <SelectItem key={e.value} value={e.value}>{e.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Budget preference</Label>
                <Select
                  value={form.watch('budget')}
                  onValueChange={(v) => form.setValue('budget', v as QuizSchema['budget'])}
                >
                  <SelectTrigger className="mt-1.5 bg-slate-900 border-slate-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {BUDGET_OPTIONS.map((b) => (
                      <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </QuizStep>
        )}

        {step === 6 && (
          <QuizStep title="Review & Submit" description="Review your answers before getting your personalized recommendations.">
            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-6">
              <SummaryRow label="Name" value={form.watch('name') || 'Not provided'} />
              <SummaryRow label="Zodiac" value={formatZodiac(form.watch('zodiac_sign'))} />
              <SummaryRow label="Element" value={formatElement(form.watch('element'))} />
              <SummaryRow
                label="Intentions"
                value={(form.watch('intentions') as Intention[]).map(formatIntention).join(', ')}
              />
              <SummaryRow
                label="Chakras"
                value={(form.watch('chakras') as Chakra[]).map(formatChakra).join(', ')}
              />
              <SummaryRow
                label="Usage"
                value={(form.watch('usage') as UsageType[]).map(formatUsage).join(', ')}
              />
              <SummaryRow label="Experience" value={formatExperience(form.watch('experience'))} />
              <SummaryRow label="Budget" value={formatBudget(form.watch('budget'))} />
            </div>
          </QuizStep>
        )}

        <div className="mt-8 flex justify-between">
          <Button
            type="button"
            variant="outline"
            onClick={prevStep}
            disabled={step === 1 || loading}
            className="border-slate-700"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          {step < totalSteps ? (
            <Button type="button" onClick={handleNext} className="bg-purple-700 hover:bg-purple-600">
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="bg-amber-500 text-slate-950 hover:bg-amber-400"
            >
              {loading ? (
                'Generating...'
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Get Recommendations
                </>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-slate-800 pb-2 last:border-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-200">{value}</span>
    </div>
  );
}
