// src/hooks/usePositions.ts
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Position } from '@/types/position';

const API_URL = '/api/positions';

export function usePositions() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const fetchPositions = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    
    try {
      const response = await axios.get<Position[]>(API_URL);
      setPositions(response.data);
    } catch (error) {
      console.error('Error fetching positions:', error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPositions();
  }, [fetchPositions]);

  const refetch = useCallback(() => {
    fetchPositions();
  }, [fetchPositions]);

  return {
    positions,
    isLoading,
    isError,
    refetch,
  };
}