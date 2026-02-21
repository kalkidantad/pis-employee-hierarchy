// src/api/positions.ts
import axios from "axios";
import { Position, CreatePositionPayload } from "@/types/position";

const API_URL = '/api/positions';

export const fetchPositions = async (): Promise<Position[]> => {
  const { data } = await axios.get(API_URL);
  return data;
};

export const getPosition = async (id: string): Promise<Position> => {
  const { data } = await axios.get(`${API_URL}/${id}`);
  return data;
};

export const createPosition = async (position: CreatePositionPayload): Promise<Position> => {
  const { data } = await axios.post(API_URL, position);
  return data;
};

export const updatePosition = async (id: string, position: Partial<CreatePositionPayload>): Promise<Position> => {
  const { data } = await axios.put(`${API_URL}/${id}`, position);
  return data;
};

export const deletePositionById = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
