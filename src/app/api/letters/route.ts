import { NextResponse } from 'next/server';
import { arabicLetters } from '@/lib/data/letters';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
        const letter = arabicLetters.find((l) => l.id === parseInt(id));
        if (!letter) return NextResponse.json({ error: 'Letter not found' }, { status: 404 });
        return NextResponse.json(letter);
    }

    return NextResponse.json(arabicLetters);
}
