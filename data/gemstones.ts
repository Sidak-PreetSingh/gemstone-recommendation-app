import type { Gemstone } from '@/types/gemstone';

const now = new Date().toISOString();

export const gemstones: Gemstone[] = [
  {
    id: '1',
    name: 'Amethyst',
    slug: 'amethyst',
    description:
      'A calming purple quartz prized for spiritual protection and mental clarity. Amethyst has been treasured for centuries as a stone of sobriety, intuition, and peaceful sleep.',
    properties: ['calming', 'intuition', 'protection', 'sobriety', 'sleep'],
    zodiac_signs: ['pisces', 'aquarius', 'virgo'],
    chakras: ['third_eye', 'crown'],
    colors: ['purple', 'violet'],
    intentions: ['spiritual', 'clarity', 'health'],
    hardness: 7,
    origin: 'Brazil, Uruguay, Zambia',
    price_range: '20_50',
    created_at: now,
  },
  {
    id: '2',
    name: 'Rose Quartz',
    slug: 'rose-quartz',
    description:
      'The quintessential stone of unconditional love and emotional healing. Rose Quartz opens the heart to compassion, self-love, and harmonious relationships.',
    properties: ['love', 'compassion', 'emotional healing', 'harmony'],
    zodiac_signs: ['taurus', 'libra', 'cancer'],
    chakras: ['heart'],
    colors: ['pink', 'rose'],
    intentions: ['love', 'health', 'spiritual'],
    hardness: 7,
    origin: 'Brazil, Madagascar, South Africa',
    price_range: 'under_20',
    created_at: now,
  },
  {
    id: '3',
    name: 'Black Tourmaline',
    slug: 'black-tourmaline',
    description:
      'A powerful grounding and protective stone that shields against negative energy and electromagnetic pollution. Ideal for creating energetic boundaries.',
    properties: ['protection', 'grounding', 'purification', 'strength'],
    zodiac_signs: ['scorpio', 'capricorn', 'libra'],
    chakras: ['root'],
    colors: ['black'],
    intentions: ['protection', 'health', 'clarity'],
    hardness: 7.5,
    origin: 'Brazil, Africa, Pakistan',
    price_range: '20_50',
    created_at: now,
  },
  {
    id: '4',
    name: 'Citrine',
    slug: 'citrine',
    description:
      'Known as the merchant\'s stone, Citrine radiates joy, confidence, and abundance. It energizes the solar plexus and attracts prosperity and success.',
    properties: ['abundance', 'joy', 'confidence', 'manifestation'],
    zodiac_signs: ['aries', 'gemini', 'leo', 'libra'],
    chakras: ['solar_plexus', 'sacral'],
    colors: ['yellow', 'golden'],
    intentions: ['abundance', 'career', 'creativity'],
    hardness: 7,
    origin: 'Brazil, Madagascar, Russia',
    price_range: '20_50',
    created_at: now,
  },
  {
    id: '5',
    name: 'Lapis Lazuli',
    slug: 'lapis-lazuli',
    description:
      'A royal blue stone of wisdom, truth, and inner vision. Lapis Lazuli has been used since ancient Egypt to enhance communication and spiritual insight.',
    properties: ['wisdom', 'truth', 'communication', 'inner vision'],
    zodiac_signs: ['sagittarius', 'libra', 'aquarius'],
    chakras: ['throat', 'third_eye'],
    colors: ['blue', 'gold'],
    intentions: ['clarity', 'spiritual', 'career'],
    hardness: 5.5,
    origin: 'Afghanistan, Chile, Russia',
    price_range: '50_100',
    created_at: now,
  },
  {
    id: '6',
    name: 'Clear Quartz',
    slug: 'clear-quartz',
    description:
      'The master healer and amplifier of energy. Clear Quartz can be programmed for any intention and enhances the properties of other crystals.',
    properties: ['amplification', 'clarity', 'healing', 'versatility'],
    zodiac_signs: ['aries', 'leo', 'capricorn'],
    chakras: ['crown', 'third_eye'],
    colors: ['clear', 'white'],
    intentions: ['clarity', 'spiritual', 'health'],
    hardness: 7,
    origin: 'Worldwide',
    price_range: 'under_20',
    created_at: now,
  },
  {
    id: '7',
    name: "Tiger's Eye",
    slug: 'tigers-eye',
    description:
      'A golden-brown stone of courage, focus, and practical action. Tiger\'s Eye helps you see clearly, make confident decisions, and manifest goals.',
    properties: ['courage', 'focus', 'confidence', 'grounding'],
    zodiac_signs: ['capricorn', 'leo', 'gemini'],
    chakras: ['solar_plexus', 'root'],
    colors: ['golden', 'brown'],
    intentions: ['career', 'protection', 'clarity'],
    hardness: 7,
    origin: 'South Africa, Australia, India',
    price_range: 'under_20',
    created_at: now,
  },
  {
    id: '8',
    name: 'Moonstone',
    slug: 'moonstone',
    description:
      'A luminous stone connected to lunar cycles, intuition, and feminine energy. Moonstone supports emotional balance and new beginnings.',
    properties: ['intuition', 'emotional balance', 'new beginnings', 'feminine energy'],
    zodiac_signs: ['cancer', 'scorpio', 'libra'],
    chakras: ['sacral', 'third_eye', 'crown'],
    colors: ['white', 'rainbow', 'peach'],
    intentions: ['love', 'spiritual', 'health'],
    hardness: 6,
    origin: 'Sri Lanka, India, Madagascar',
    price_range: '20_50',
    created_at: now,
  },
  {
    id: '9',
    name: 'Obsidian',
    slug: 'obsidian',
    description:
      'Volcanic glass that cuts through illusion and provides deep psychic protection. Obsidian reveals truth and aids in shadow work and transformation.',
    properties: ['protection', 'truth', 'transformation', 'grounding'],
    zodiac_signs: ['scorpio', 'sagittarius', 'capricorn'],
    chakras: ['root'],
    colors: ['black'],
    intentions: ['protection', 'spiritual', 'clarity'],
    hardness: 5.5,
    origin: 'Mexico, Iceland, United States',
    price_range: 'under_20',
    created_at: now,
  },
  {
    id: '10',
    name: 'Labradorite',
    slug: 'labradorite',
    description:
      'A mystical stone with iridescent flashes that awakens magic and psychic abilities. Labradorite is a stone of transformation and spiritual awakening.',
    properties: ['magic', 'transformation', 'intuition', 'protection'],
    zodiac_signs: ['leo', 'scorpio', 'sagittarius'],
    chakras: ['third_eye', 'throat'],
    colors: ['gray', 'blue', 'green'],
    intentions: ['spiritual', 'creativity', 'protection'],
    hardness: 6,
    origin: 'Canada, Madagascar, Finland',
    price_range: '20_50',
    created_at: now,
  },
  {
    id: '11',
    name: 'Jade',
    slug: 'jade',
    description:
      'A stone of harmony, prosperity, and longevity cherished in Chinese culture for millennia. Jade brings balance, good fortune, and heart-centered wisdom.',
    properties: ['harmony', 'prosperity', 'longevity', 'wisdom'],
    zodiac_signs: ['taurus', 'libra', 'virgo'],
    chakras: ['heart'],
    colors: ['green', 'white'],
    intentions: ['abundance', 'health', 'love'],
    hardness: 6.5,
    origin: 'Myanmar, China, Guatemala',
    price_range: '50_100',
    created_at: now,
  },
  {
    id: '12',
    name: 'Malachite',
    slug: 'malachite',
    description:
      'A vibrant green stone of deep transformation and heart healing. Malachite absorbs negative energy and encourages risk-taking and positive change.',
    properties: ['transformation', 'protection', 'heart healing', 'change'],
    zodiac_signs: ['scorpio', 'capricorn', 'taurus'],
    chakras: ['heart', 'solar_plexus'],
    colors: ['green'],
    intentions: ['health', 'protection', 'creativity'],
    hardness: 3.5,
    origin: 'Democratic Republic of Congo, Russia, Australia',
    price_range: '20_50',
    created_at: now,
  },
  {
    id: '13',
    name: 'Carnelian',
    slug: 'carnelian',
    description:
      'A vibrant orange-red stone of vitality, creativity, and motivation. Carnelian ignites passion, courage, and the confidence to pursue your dreams.',
    properties: ['vitality', 'creativity', 'courage', 'motivation'],
    zodiac_signs: ['aries', 'virgo', 'leo'],
    chakras: ['sacral', 'root'],
    colors: ['orange', 'red'],
    intentions: ['creativity', 'career', 'love'],
    hardness: 7,
    origin: 'India, Brazil, Uruguay',
    price_range: 'under_20',
    created_at: now,
  },
  {
    id: '14',
    name: 'Aquamarine',
    slug: 'aquamarine',
    description:
      'A serene blue-green beryl that embodies the calming energy of the sea. Aquamarine soothes anxiety, enhances communication, and supports courage.',
    properties: ['calming', 'communication', 'courage', 'clarity'],
    zodiac_signs: ['pisces', 'aquarius', 'gemini'],
    chakras: ['throat', 'heart'],
    colors: ['blue', 'aqua'],
    intentions: ['clarity', 'health', 'love'],
    hardness: 7.5,
    origin: 'Brazil, Madagascar, Pakistan',
    price_range: '50_100',
    created_at: now,
  },
  {
    id: '15',
    name: 'Pyrite',
    slug: 'pyrite',
    description:
      'Known as Fool\'s Gold, Pyrite attracts wealth and shields against negative energy. It boosts willpower, confidence, and manifestation abilities.',
    properties: ['abundance', 'protection', 'willpower', 'confidence'],
    zodiac_signs: ['leo', 'aries', 'sagittarius'],
    chakras: ['solar_plexus', 'root'],
    colors: ['gold', 'metallic'],
    intentions: ['abundance', 'career', 'protection'],
    hardness: 6.5,
    origin: 'Spain, Peru, United States',
    price_range: 'under_20',
    created_at: now,
  },
  {
    id: '16',
    name: 'Sodalite',
    slug: 'sodalite',
    description:
      'A deep blue stone of logic, truth, and rational thinking balanced with intuition. Sodalite enhances self-expression and emotional balance.',
    properties: ['logic', 'truth', 'communication', 'balance'],
    zodiac_signs: ['sagittarius', 'virgo', 'aquarius'],
    chakras: ['throat', 'third_eye'],
    colors: ['blue', 'white'],
    intentions: ['clarity', 'spiritual', 'health'],
    hardness: 5.5,
    origin: 'Brazil, Canada, Namibia',
    price_range: 'under_20',
    created_at: now,
  },
  {
    id: '17',
    name: 'Garnet',
    slug: 'garnet',
    description:
      'A passionate red stone of revitalization and commitment. Garnet energizes the root chakra, inspires devotion, and supports circulation and vitality.',
    properties: ['passion', 'vitality', 'commitment', 'grounding'],
    zodiac_signs: ['capricorn', 'aquarius', 'leo'],
    chakras: ['root', 'heart'],
    colors: ['red', 'burgundy'],
    intentions: ['love', 'career', 'health'],
    hardness: 7.5,
    origin: 'India, Sri Lanka, United States',
    price_range: '20_50',
    created_at: now,
  },
  {
    id: '18',
    name: 'Amazonite',
    slug: 'amazonite',
    description:
      'A soothing turquoise-green stone that harmonizes intellect and intuition. Amazonite dispels negative energy and promotes truth, courage, and communication.',
    properties: ['harmony', 'truth', 'courage', 'soothing'],
    zodiac_signs: ['virgo', 'aquarius', 'leo'],
    chakras: ['heart', 'throat'],
    colors: ['turquoise', 'green'],
    intentions: ['clarity', 'love', 'protection'],
    hardness: 6,
    origin: 'Brazil, Russia, United States',
    price_range: '20_50',
    created_at: now,
  },
  {
    id: '19',
    name: 'Rhodonite',
    slug: 'rhodonite',
    description:
      'A pink stone with black manganese inclusions, Rhodonite heals emotional wounds and nurtures self-love. It supports forgiveness and balanced relationships.',
    properties: ['emotional healing', 'forgiveness', 'self-love', 'balance'],
    zodiac_signs: ['taurus', 'gemini', 'scorpio'],
    chakras: ['heart', 'root'],
    colors: ['pink', 'black'],
    intentions: ['love', 'health', 'protection'],
    hardness: 6,
    origin: 'Russia, Australia, Sweden',
    price_range: '20_50',
    created_at: now,
  },
  {
    id: '20',
    name: 'Selenite',
    slug: 'selenite',
    description:
      'A luminous white gypsum crystal that cleanses energy and connects to higher realms. Selenite never needs cleansing and amplifies spiritual practices.',
    properties: ['cleansing', 'clarity', 'spiritual connection', 'peace'],
    zodiac_signs: ['taurus', 'cancer', 'pisces'],
    chakras: ['crown', 'third_eye'],
    colors: ['white', 'clear'],
    intentions: ['spiritual', 'clarity', 'health'],
    hardness: 2,
    origin: 'Morocco, Mexico, United States',
    price_range: 'under_20',
    created_at: now,
  },
];

export function getGemstoneBySlug(slug: string): Gemstone | undefined {
  return gemstones.find((g) => g.slug === slug);
}

export function getGemstoneByName(name: string): Gemstone | undefined {
  return gemstones.find(
    (g) => g.name.toLowerCase() === name.toLowerCase()
  );
}

export function getRelatedGemstones(gemstone: Gemstone, limit = 4): Gemstone[] {
  return gemstones
    .filter((g) => g.id !== gemstone.id)
    .map((g) => ({
      gemstone: g,
      score:
        g.chakras.filter((c) => gemstone.chakras.includes(c)).length * 3 +
        g.intentions.filter((i) => gemstone.intentions.includes(i)).length * 2 +
        g.zodiac_signs.filter((z) => gemstone.zodiac_signs.includes(z)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.gemstone);
}

export function filterGemstones(
  search: string,
  zodiac: string,
  chakra: string,
  intention: string,
  color: string
): Gemstone[] {
  return gemstones.filter((g) => {
    const matchesSearch =
      !search ||
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.description.toLowerCase().includes(search.toLowerCase());
    const matchesZodiac = zodiac === 'all' || g.zodiac_signs.includes(zodiac as Gemstone['zodiac_signs'][number]);
    const matchesChakra = chakra === 'all' || g.chakras.includes(chakra as Gemstone['chakras'][number]);
    const matchesIntention =
      intention === 'all' || g.intentions.includes(intention as Gemstone['intentions'][number]);
    const matchesColor =
      color === 'all' || g.colors.some((c) => c.toLowerCase() === color.toLowerCase());
    return matchesSearch && matchesZodiac && matchesChakra && matchesIntention && matchesColor;
  });
}
