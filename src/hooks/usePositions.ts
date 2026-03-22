// src/hooks/usePositions.ts
import { useQuery } from '@tanstack/react-query';
import { fetchPositionParentOptions } from '@/api/positions';

/** Shared key so mutations can invalidate and every consumer refetches together. */
export const POSITION_PARENT_OPTIONS_QUERY_KEY = ['positions', 'parent-options'] as const;

/**
 * Parent dropdown options (flat id + title). Backed by React Query so
 * `invalidateQueries({ queryKey: POSITION_PARENT_OPTIONS_QUERY_KEY })` refreshes
 * all forms without a page reload.
 */
export function usePositions() {
  const { data = [], isLoading, isError, refetch } = useQuery({
    queryKey: POSITION_PARENT_OPTIONS_QUERY_KEY,
    queryFn: fetchPositionParentOptions,
  });

  return {
    positions: data,
    isLoading,
    isError,
    refetch,
  };
}
