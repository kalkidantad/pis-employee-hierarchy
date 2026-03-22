// src/api/positions.ts
import axios from "axios";
import { Position, CreatePositionPayload } from "@/types/position";

/**
 * Why a dedicated API module:
 * - Keeps HTTP concerns out of UI components/hooks.
 * - Central place to map backend contracts to frontend types.
 *
 * Backend (NestJS) uses:
 * - `name` (not `title`)
 * - UUID ids
 * - `/positions` base route
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3000";
const API_URL = `${API_BASE_URL}/positions`;

type BackendPosition = {
  id: string;
  name: string;
  description?: string | null;
  parentId?: string | null;
  children?: BackendPosition[];
};

function toFrontend(p: BackendPosition): Position {
  return {
    id: p.id,
    title: p.name,
    description: p.description ?? undefined,
    parentId: p.parentId ?? null,
    children: p.children?.map(toFrontend),
  };
}

function toBackendCreate(payload: CreatePositionPayload) {
  return {
    name: payload.title,
    description: payload.description,
    parentId: payload.parentId ?? undefined,
  };
}

/** Paginated / lazy listing: roots only (GET /positions). */
export const fetchPositions = async (): Promise<Position[]> => {
  const { data } = await axios.get<BackendPosition[]>(API_URL);
  return data.map(toFrontend);
};

/** Full flat id+name list for parent dropdowns (single query, no pagination). */
export const fetchPositionParentOptions = async (): Promise<Position[]> => {
  const { data } = await axios.get<{ id: string; name: string }[]>(
    `${API_URL}/parent-options`,
  );
  return data.map((p) => ({
    id: p.id,
    title: p.name,
    parentId: null,
  }));
};

export const fetchPositionsTree = async (): Promise<Position[]> => {
  const { data } = await axios.get<BackendPosition[]>(`${API_URL}/tree`);
  return data.map(toFrontend);
};

export const getPosition = async (id: string): Promise<Position> => {
  const { data } = await axios.get<BackendPosition>(`${API_URL}/${id}`);
  return toFrontend(data);
};

export const createPosition = async (position: CreatePositionPayload): Promise<Position> => {
  const { data } = await axios.post<BackendPosition>(API_URL, toBackendCreate(position));
  return toFrontend(data);
};

export const updatePosition = async (
  id: string,
  position: Partial<CreatePositionPayload>,
): Promise<Position> => {
  const { data } = await axios.patch<BackendPosition>(`${API_URL}/${id}`, {
    ...(position.title !== undefined ? { name: position.title } : {}),
    ...(position.description !== undefined ? { description: position.description } : {}),
    ...(position.parentId !== undefined ? { parentId: position.parentId } : {}),
  });
  return toFrontend(data);
};

export const deletePositionById = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
