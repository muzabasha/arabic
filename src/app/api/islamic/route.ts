import { NextResponse } from 'next/server';
import { islamicContent } from '@/lib/data/islamic-content';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const id = searchParams.get('id');

    if (id) {
        const item = islamicContent.find((c) => c.id === parseInt(id));
        if (!item) return NextResponse.json({ error: 'Content not found' }, { status: 404 });
        return NextResponse.json(item);
    }

    const filtered = type
        ? islamicContent.filter((c) => c.type === type)
        : islamicContent;

    return NextResponse.json(filtered);
}
