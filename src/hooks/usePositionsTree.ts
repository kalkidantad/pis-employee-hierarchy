import { useCallback, useEffect, useState } from 'react';
import { Position } from '@/types/position';
import { fetchPositionsTree } from '@/api/positions';

/**
 * Why a separate hook:
 * - The form needs a flat list (for parent dropdown).
 * - The tree page should consume the backend tree endpoint directly for scalability.
 */
export function usePositionsTree() {
  const [tree, setTree] = useState<Position[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const data = await fetchPositionsTree();
      setTree(data);
    } catch (e) {
      console.error('Error fetching positions tree:', e);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { tree, isLoading, isError, refetch: load };
}

