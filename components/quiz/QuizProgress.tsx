import { Progress } from '@/components/ui/progress';

interface QuizProgressProps {
  step: number;
  totalSteps: number;
}

const STEP_LABELS = [
  'Basic Info',
  'Zodiac & Element',
  'Intentions',
  'Chakra Focus',
  'Lifestyle',
  'Review',
];

export function QuizProgress({ step, totalSteps }: QuizProgressProps) {
  const progress = (step / totalSteps) * 100;

  return (
    <div className="mb-8 space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-purple-300">
          Step {step} of {totalSteps}: {STEP_LABELS[step - 1]}
        </span>
        <span className="text-slate-400">{Math.round(progress)}%</span>
      </div>
      <Progress value={progress} className="h-2 bg-slate-800" />
      <div className="hidden gap-1 sm:flex">
        {STEP_LABELS.map((label, i) => (
          <div
            key={label}
            className={`flex-1 rounded-full py-1 text-center text-xs ${
              i + 1 <= step
                ? 'bg-purple-900/50 text-purple-200'
                : 'bg-slate-800/50 text-slate-500'
            }`}
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
