// src/types/position.ts
export interface Position {
  id: string;
  title: string;
  description?: string;
  parentId?: string | null;
  children?: Position[];
}

/** Payload for creating a position (no id yet) */
export type CreatePositionPayload = Omit<Position, 'id'>;