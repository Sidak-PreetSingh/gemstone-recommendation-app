import OpenAI from 'openai';
import { gemstones } from '@/data/gemstones';
import type { QuizFormData } from '@/types/quiz';
import type { RecommendationResponse } from '@/types/recommendation';
import {
  formatBudget,
  formatChakra,
  formatElement,
  formatExperience,
  formatIntention,
  formatUsage,
  formatZodiac,
} from '@/lib/utils';
import { recommendationResponseSchema } from '@/lib/validations/quiz';

function buildPrompt(data: QuizFormData): string {
  return `You are an expert gemologist and crystal healer with deep knowledge of astrology, chakras, and metaphysical properties of gemstones.
Based on the following user profile, recommend 3-5 gemstones that would be most beneficial for them. For each gemstone provide:

Name of the gemstone
Why it's specifically suited for this person (2-3 sentences, personal and specific)
How to use it for their stated intentions
A compatibility score (1-10) with brief reasoning

User Profile:

Zodiac Sign: ${formatZodiac(data.zodiac_sign)}
Element: ${formatElement(data.element)}
Intentions: ${data.intentions.map(formatIntention).join(', ')}
Chakra focus: ${data.chakras.map(formatChakra).join(', ')}
Usage preference: ${data.usage.map(formatUsage).join(', ')}
Experience level: ${formatExperience(data.experience)}
Budget: ${formatBudget(data.budget)}

Available gemstones to choose from: ${gemstones.map((g) => g.name).join(', ')}

Respond ONLY in valid JSON format with this structure:

{
  "recommendations": [
    {
      "gemstone_name": "string",
      "compatibility_score": number,
      "personal_reason": "string",
      "usage_guidance": "string",
      "brief_affirmation": "string"
    }
  ],
  "overall_message": "string (2-3 sentences of personalized holistic guidance)"
}`;
}

function getRuleBasedRecommendations(data: QuizFormData): RecommendationResponse {
  const scored = gemstones
    .map((gem) => {
      let score = 0;
      if (gem.zodiac_signs.includes(data.zodiac_sign)) score += 3;
      gem.intentions.forEach((i) => {
        if (data.intentions.includes(i)) score += 2;
      });
      gem.chakras.forEach((c) => {
        if (data.chakras.includes(c)) score += 2;
      });
      if (gem.price_range === data.budget) score += 1;
      return { gem, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const recommendations = scored.map(({ gem, score }) => ({
    gemstone_name: gem.name,
    compatibility_score: Math.min(10, Math.max(6, score + 3)),
    personal_reason: `${gem.name} aligns beautifully with your ${formatZodiac(data.zodiac_sign)} energy and supports your focus on ${data.intentions.map(formatIntention).join(' and ')}. Its ${gem.properties.slice(0, 2).join(' and ')} properties resonate with your ${data.chakras.map(formatChakra).join(' and ')} chakra goals.`,
    usage_guidance: `For your ${data.usage.map(formatUsage).join(', ')} preferences, keep ${gem.name} close during meditation or daily activities. Set an intention each morning while holding the stone.`,
    brief_affirmation: `I am aligned with the healing energy of ${gem.name} and open to its guidance.`,
  }));

  return {
    recommendations,
    overall_message: `Based on your unique cosmic profile as a ${formatZodiac(data.zodiac_sign)} with ${formatElement(data.element)} element energy, these gemstones have been carefully matched to support your journey toward ${data.intentions.map(formatIntention).join(', ')}. Trust your intuition when choosing which stone calls to you most strongly.`,
  };
}

export async function generateRecommendations(
  data: QuizFormData
): Promise<{ response: RecommendationResponse; source: 'ai' | 'fallback' }> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return { response: getRuleBasedRecommendations(data), source: 'fallback' };
  }

  try {
    const openai = new OpenAI({ apiKey });
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: buildPrompt(data) }],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) throw new Error('Empty AI response');

    const parsed = recommendationResponseSchema.parse(JSON.parse(content));
    return { response: parsed, source: 'ai' };
  } catch {
    return { response: getRuleBasedRecommendations(data), source: 'fallback' };
  }
}
