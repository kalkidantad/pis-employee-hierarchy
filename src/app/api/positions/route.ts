import { NextRequest, NextResponse } from 'next/server';
import { getPositions, addPosition } from './store';
import { CreatePositionPayload } from '@/types/position';

export async function GET() {
  try {
    const positions = getPositions();
    return NextResponse.json(positions);
  } catch (e) {
    console.error('GET /api/positions', e);
    return NextResponse.json(
      { error: 'Failed to load positions' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CreatePositionPayload & { id?: string };
    const { title, description, parentId } = body;
    if (!title || typeof title !== 'string' || !title.trim()) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      );
    }
    const position = addPosition({
      title: title.trim(),
      description: description?.trim() || undefined,
      parentId: parentId ?? null,
    });
    return NextResponse.json(position, { status: 201 });
  } catch (e) {
    console.error('POST /api/positions', e);
    return NextResponse.json(
      { error: 'Failed to create position' },
      { status: 500 }
    );
  }
}
