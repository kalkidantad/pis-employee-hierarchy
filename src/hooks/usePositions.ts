// src/hooks/usePositions.ts
import { useState, useEffect, useCallback } from 'react';
import { Position } from '@/types/position';
import { fetchPositions as fetchPositionsApi } from '@/api/positions';

export function usePositions() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    
    try {
      const data = await fetchPositionsApi();
      setPositions(data);
    } catch (error) {
      console.error('Error fetching positions:', error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const refetch = useCallback(() => {
    load();
  }, [load]);

  return {
    positions,
    isLoading,
    isError,
    refetch,
  };
}