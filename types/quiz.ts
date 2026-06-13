export type ZodiacSign =
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces';

export type Element = 'earth' | 'water' | 'fire' | 'air';

export type Intention =
  | 'love'
  | 'career'
  | 'health'
  | 'protection'
  | 'clarity'
  | 'spiritual'
  | 'creativity'
  | 'abundance';

export type Chakra =
  | 'root'
  | 'sacral'
  | 'solar_plexus'
  | 'heart'
  | 'throat'
  | 'third_eye'
  | 'crown';

export type UsageType = 'jewelry' | 'meditation' | 'home_decor' | 'carry';

export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export type BudgetRange = 'under_20' | '20_50' | '50_100' | '100_plus';

export type Gender = 'male' | 'female' | 'non_binary' | 'prefer_not_to_say';

export interface QuizFormData {
  name?: string;
  date_of_birth?: string;
  gender?: Gender;
  zodiac_sign: ZodiacSign;
  element: Element;
  intentions: Intention[];
  chakras: Chakra[];
  usage: UsageType[];
  experience: ExperienceLevel;
  budget: BudgetRange;
}

export const INTENTION_OPTIONS: { value: Intention; label: string }[] = [
  { value: 'love', label: 'Love & relationships' },
  { value: 'career', label: 'Career & success' },
  { value: 'health', label: 'Health & healing' },
  { value: 'protection', label: 'Protection & grounding' },
  { value: 'clarity', label: 'Clarity & focus' },
  { value: 'spiritual', label: 'Spiritual growth' },
  { value: 'creativity', label: 'Creativity & inspiration' },
  { value: 'abundance', label: 'Abundance & prosperity' },
];

export const CHAKRA_OPTIONS: { value: Chakra; label: string; color: string }[] = [
  { value: 'root', label: 'Root', color: '#EF4444' },
  { value: 'sacral', label: 'Sacral', color: '#F97316' },
  { value: 'solar_plexus', label: 'Solar Plexus', color: '#EAB308' },
  { value: 'heart', label: 'Heart', color: '#22C55E' },
  { value: 'throat', label: 'Throat', color: '#3B82F6' },
  { value: 'third_eye', label: 'Third Eye', color: '#6366F1' },
  { value: 'crown', label: 'Crown', color: '#A855F7' },
];

export const ZODIAC_OPTIONS: { value: ZodiacSign; label: string }[] = [
  { value: 'aries', label: 'Aries' },
  { value: 'taurus', label: 'Taurus' },
  { value: 'gemini', label: 'Gemini' },
  { value: 'cancer', label: 'Cancer' },
  { value: 'leo', label: 'Leo' },
  { value: 'virgo', label: 'Virgo' },
  { value: 'libra', label: 'Libra' },
  { value: 'scorpio', label: 'Scorpio' },
  { value: 'sagittarius', label: 'Sagittarius' },
  { value: 'capricorn', label: 'Capricorn' },
  { value: 'aquarius', label: 'Aquarius' },
  { value: 'pisces', label: 'Pisces' },
];

export const ELEMENT_OPTIONS: { value: Element; label: string }[] = [
  { value: 'earth', label: 'Earth' },
  { value: 'water', label: 'Water' },
  { value: 'fire', label: 'Fire' },
  { value: 'air', label: 'Air' },
];

export const USAGE_OPTIONS: { value: UsageType; label: string }[] = [
  { value: 'jewelry', label: 'Wear as jewelry' },
  { value: 'meditation', label: 'Meditate with it' },
  { value: 'home_decor', label: 'Home décor' },
  { value: 'carry', label: 'Carry in pocket' },
];

export const EXPERIENCE_OPTIONS: { value: ExperienceLevel; label: string }[] = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

export const BUDGET_OPTIONS: { value: BudgetRange; label: string }[] = [
  { value: 'under_20', label: 'Under $20' },
  { value: '20_50', label: '$20 – $50' },
  { value: '50_100', label: '$50 – $100' },
  { value: '100_plus', label: '$100+' },
];
