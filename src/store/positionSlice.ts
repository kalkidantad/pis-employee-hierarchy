// src/store/positionSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Position } from '@/types/position';

interface PositionsState {
  positions: Position[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: PositionsState = {
  positions: [],
  status: 'idle',
  error: null,
};

const positionSlice = createSlice({
  name: 'positions',
  initialState,
  reducers: {
    addPosition: (state, action: PayloadAction<Position>) => {
      state.positions.push(action.payload);
    },
    updatePosition: (state, action: PayloadAction<Position>) => {
      const index = state.positions.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.positions[index] = action.payload;
      }
    },
    deletePosition: (state, action: PayloadAction<string>) => {
      state.positions = state.positions.filter(p => p.id !== action.payload);
    },
    setPositions: (state, action: PayloadAction<Position[]>) => {
      state.positions = action.payload;
    },
    setStatus: (state, action: PayloadAction<PositionsState['status']>) => {
      state.status = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { 
  addPosition, 
  updatePosition, 
  deletePosition,
  setPositions,
  setStatus,
  setError
} = positionSlice.actions;

export default positionSlice.reducer;