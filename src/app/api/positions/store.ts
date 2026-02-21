import { Position } from '@/types/position';

const seed: Position[] = [
  { id: '1', title: 'CEO', description: 'Chief Executive Officer', parentId: null },
  { id: '2', title: 'CTO', description: 'Chief Technology Officer', parentId: '1' },
  { id: '3', title: 'CFO', description: 'Chief Financial Officer', parentId: '1' },
  { id: '4', title: 'Project Manager', description: 'Manages projects', parentId: '2' },
];

let positions: Position[] = [...seed];

export function getPositions(): Position[] {
  return positions;
}

export function getPositionById(id: string): Position | undefined {
  return positions.find((p) => p.id === id);
}

export function addPosition(p: Omit<Position, 'id'> & { id?: string }): Position {
  const id = p.id ?? crypto.randomUUID();
  const position: Position = {
    id,
    title: p.title,
    description: p.description,
    parentId: p.parentId ?? null,
  };
  positions.push(position);
  return position;
}

export function updatePosition(id: string, patch: Partial<Omit<Position, 'id'>>): Position | undefined {
  const index = positions.findIndex((p) => p.id === id);
  if (index === -1) return undefined;
  positions[index] = { ...positions[index], ...patch, id };
  return positions[index];
}

export function deletePosition(id: string): boolean {
  const index = positions.findIndex((p) => p.id === id);
  if (index === -1) return false;
  positions = positions.filter((p) => p.id !== id);
  return true;
}
