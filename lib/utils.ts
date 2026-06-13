import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ZodiacSign } from '@/types/quiz';
import {
  BUDGET_OPTIONS,
  CHAKRA_OPTIONS,
  ELEMENT_OPTIONS,
  EXPERIENCE_OPTIONS,
  INTENTION_OPTIONS,
  USAGE_OPTIONS,
  ZODIAC_OPTIONS,
} from '@/types/quiz';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getZodiacFromDate(dateString: string): ZodiacSign {
  const date = new Date(dateString + 'T12:00:00');
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'aquarius';
  return 'pisces';
}

export function formatZodiac(sign: ZodiacSign): string {
  return ZODIAC_OPTIONS.find((z) => z.value === sign)?.label ?? sign;
}

export function formatIntention(value: string): string {
  return INTENTION_OPTIONS.find((i) => i.value === value)?.label ?? value;
}

export function formatChakra(value: string): string {
  return CHAKRA_OPTIONS.find((c) => c.value === value)?.label ?? value;
}

export function formatElement(value: string): string {
  return ELEMENT_OPTIONS.find((e) => e.value === value)?.label ?? value;
}

export function formatUsage(value: string): string {
  return USAGE_OPTIONS.find((u) => u.value === value)?.label ?? value;
}

export function formatExperience(value: string): string {
  return EXPERIENCE_OPTIONS.find((e) => e.value === value)?.label ?? value;
}

export function formatBudget(value: string): string {
  return BUDGET_OPTIONS.find((b) => b.value === value)?.label ?? value;
}

const GRADIENT_MAP: Record<string, string> = {
  purple: 'from-purple-600 to-indigo-700',
  violet: 'from-violet-500 to-purple-700',
  pink: 'from-pink-400 to-rose-600',
  rose: 'from-rose-300 to-pink-500',
  black: 'from-gray-800 to-gray-950',
  yellow: 'from-yellow-400 to-amber-500',
  golden: 'from-amber-400 to-yellow-600',
  blue: 'from-blue-500 to-indigo-600',
  gold: 'from-yellow-500 to-amber-600',
  clear: 'from-slate-200 to-slate-400',
  white: 'from-slate-100 to-slate-300',
  brown: 'from-amber-700 to-orange-900',
  rainbow: 'from-indigo-400 via-purple-400 to-pink-400',
  peach: 'from-orange-200 to-pink-300',
  gray: 'from-slate-500 to-slate-700',
  green: 'from-emerald-500 to-teal-600',
  orange: 'from-orange-500 to-red-500',
  red: 'from-red-500 to-rose-700',
  aqua: 'from-cyan-400 to-blue-500',
  turquoise: 'from-teal-400 to-cyan-500',
  burgundy: 'from-red-800 to-rose-900',
  metallic: 'from-yellow-600 to-amber-800',
};

export function getGemstoneGradient(colors: string[]): string {
  const primary = colors[0]?.toLowerCase() ?? 'purple';
  return GRADIENT_MAP[primary] ?? 'from-purple-600 to-indigo-700';
}

export function slugify(name: string): string {
  return name.toLowerCase().replace(/['']/g, '').replace(/\s+/g, '-');
}
