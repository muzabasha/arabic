import { NextResponse } from 'next/server';
import { quizQuestions } from '@/lib/data/quizzes';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const stage = searchParams.get('stage');

    const filtered = stage
        ? quizQuestions.filter((q) => q.stage === parseInt(stage))
        : quizQuestions;

    return NextResponse.json(filtered);
}
