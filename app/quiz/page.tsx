import { QuizForm } from '@/components/quiz/QuizForm';

export const metadata = {
  title: 'Gemstone Quiz',
  description: 'Take our guided quiz to receive personalized gemstone recommendations.',
};

export default function QuizPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold text-white">Find Your Perfect Gemstone</h1>
        <p className="mt-3 text-slate-400">
          Answer a few questions and let our AI match you with crystals aligned to your energy.
        </p>
      </div>
      <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-slate-800 bg-slate-900/30 p-6 sm:p-8">
        <QuizForm />
      </div>
    </div>
  );
}
