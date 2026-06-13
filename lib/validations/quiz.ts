import { z } from 'zod';

export const quizSchema = z.object({
  name: z.string().max(100).optional(),
  date_of_birth: z.string().optional(),
  gender: z.enum(['male', 'female', 'non_binary', 'prefer_not_to_say']).optional(),
  zodiac_sign: z.enum([
    'aries',
    'taurus',
    'gemini',
    'cancer',
    'leo',
    'virgo',
    'libra',
    'scorpio',
    'sagittarius',
    'capricorn',
    'aquarius',
    'pisces',
  ]),
  element: z.enum(['earth', 'water', 'fire', 'air']),
  intentions: z
    .array(
      z.enum([
        'love',
        'career',
        'health',
        'protection',
        'clarity',
        'spiritual',
        'creativity',
        'abundance',
      ])
    )
    .min(1, 'Select at least one intention')
    .max(3, 'Select up to 3 intentions'),
  chakras: z
    .array(
      z.enum([
        'root',
        'sacral',
        'solar_plexus',
        'heart',
        'throat',
        'third_eye',
        'crown',
      ])
    )
    .min(1, 'Select at least one chakra')
    .max(2, 'Select up to 2 chakras'),
  usage: z
    .array(z.enum(['jewelry', 'meditation', 'home_decor', 'carry']))
    .min(1, 'Select at least one usage preference'),
  experience: z.enum(['beginner', 'intermediate', 'advanced']),
  budget: z.enum(['under_20', '20_50', '50_100', '100_plus']),
});

export type QuizSchema = z.infer<typeof quizSchema>;

export const recommendationResponseSchema = z.object({
  recommendations: z.array(
    z.object({
      gemstone_name: z.string(),
      compatibility_score: z.number().min(1).max(10),
      personal_reason: z.string(),
      usage_guidance: z.string(),
      brief_affirmation: z.string(),
    })
  ),
  overall_message: z.string(),
});
