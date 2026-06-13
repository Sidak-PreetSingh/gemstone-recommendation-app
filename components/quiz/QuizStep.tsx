'use client';

import { motion } from 'framer-motion';

interface QuizStepProps {
  children: React.ReactNode;
  title: string;
  description?: string;
}

export function QuizStep({ children, title, description }: QuizStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
        {description && <p className="mt-2 text-slate-400">{description}</p>}
      </div>
      {children}
    </motion.div>
  );
}
