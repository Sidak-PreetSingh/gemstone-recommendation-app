import type { Chakra, Intention, ZodiacSign } from './quiz';

export interface Gemstone {
  id: string;
  name: string;
  slug: string;
  description: string;
  properties: string[];
  zodiac_signs: ZodiacSign[];
  chakras: Chakra[];
  colors: string[];
  intentions: Intention[];
  hardness: number;
  origin: string;
  image_url?: string;
  price_range: string;
  created_at: string;
}

export type GemstoneFilter = {
  search?: string;
  zodiac?: ZodiacSign | 'all';
  chakra?: Chakra | 'all';
  intention?: Intention | 'all';
  color?: string | 'all';
};
