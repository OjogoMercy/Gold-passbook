import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';

export function useResource<T>(fetcher: () => Promise<T>) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<string>();
  const [refreshing, setRefreshing] = useState(false);
  const latest = useRef(0);

  const load = useCallback(async () => {
    const id = ++latest.current;

    try {
      const result = await fetcher();
      if (id !== latest.current) return;
      setData(result);
      setError(undefined);
    } catch (failure) {
      if (id !== latest.current) return;
      setError((failure as Error).message);
    }
  }, [fetcher]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const retry = useCallback(() => {
    setError(undefined);
    load();
  }, [load]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  return { data, error, refreshing, retry, refresh };
}
