import { NextRequest, NextResponse } from 'next/server';
import { getPositionById, updatePosition, deletePosition } from '../store';

type Params = { params: Promise<{ id: string }> };

export async function GET(
  _request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;
    const position = getPositionById(id);
    if (!position) {
      return NextResponse.json({ error: 'Position not found' }, { status: 404 });
    }
    return NextResponse.json(position);
  } catch (e) {
    console.error('GET /api/positions/[id]', e);
    return NextResponse.json(
      { error: 'Failed to load position' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, description, parentId } = body;
    const updated = updatePosition(id, {
      ...(title !== undefined && { title: typeof title === 'string' ? title.trim() : title }),
      ...(description !== undefined && { description: description === '' ? undefined : description }),
      ...(parentId !== undefined && { parentId: parentId ?? null }),
    });
    if (!updated) {
      return NextResponse.json({ error: 'Position not found' }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (e) {
    console.error('PUT /api/positions/[id]', e);
    return NextResponse.json(
      { error: 'Failed to update position' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;
    const deleted = deletePosition(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Position not found' }, { status: 404 });
    }
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    console.error('DELETE /api/positions/[id]', e);
    return NextResponse.json(
      { error: 'Failed to delete position' },
      { status: 500 }
    );
  }
}
