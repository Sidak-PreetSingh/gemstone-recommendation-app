import { NextResponse } from 'next/server';
import { generateRecommendations } from '@/lib/openai/recommend';
import { quizSchema } from '@/lib/validations/quiz';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = quizSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid quiz data', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { response, source } = await generateRecommendations(parsed.data);

    return NextResponse.json({
      recommendations: response,
      source,
    });
  } catch (error) {
    console.error('Recommendation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate recommendations' },
      { status: 500 }
    );
  }
}
