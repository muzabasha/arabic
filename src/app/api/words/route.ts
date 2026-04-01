import { NextResponse } from 'next/server';
import { arabicWords } from '@/lib/data/words';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const id = searchParams.get('id');

    if (id) {
        const word = arabicWords.find((w) => w.id === parseInt(id));
        if (!word) return NextResponse.json({ error: 'Word not found' }, { status: 404 });
        return NextResponse.json(word);
    }

    const filtered = category
        ? arabicWords.filter((w) => w.category.toLowerCase() === category.toLowerCase())
        : arabicWords;

    return NextResponse.json(filtered);
}
