import type { QuizFormData } from './quiz';

export interface AIRecommendation {
  gemstone_name: string;
  compatibility_score: number;
  personal_reason: string;
  usage_guidance: string;
  brief_affirmation: string;
}

export interface RecommendationResponse {
  recommendations: AIRecommendation[];
  overall_message: string;
}

export interface SavedRecommendation {
  id: string;
  user_id: string;
  quiz_input: QuizFormData;
  recommended_gemstones: RecommendationResponse;
  ai_explanation: string;
  created_at: string;
}
