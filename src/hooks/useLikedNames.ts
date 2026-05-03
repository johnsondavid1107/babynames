import { useCallback, useEffect, useState } from 'react';
import { load, save } from '../lib/storage';
import type { LikedEntry, NameEntry } from '../types';

const KEY = 'babynames.liked.v1';

export function useLikedNames() {
  const [liked, setLiked] = useState<LikedEntry[]>(() => load<LikedEntry[]>(KEY, []));

  useEffect(() => {
    save(KEY, liked);
  }, [liked]);

  const add = useCallback((entry: NameEntry) => {
    setLiked((prev) => {
      if (prev.some((e) => e.id === entry.id)) return prev;
      return [{ ...entry, likedAt: Date.now() }, ...prev];
    });
  }, []);

  const remove = useCallback((id: string) => {
    setLiked((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const has = useCallback((id: string) => liked.some((e) => e.id === id), [liked]);

  return { liked, add, remove, has };
}
