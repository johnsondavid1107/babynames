import { useCallback, useEffect, useMemo, useState } from 'react';
import { load, save } from '../lib/storage';
import { seededShuffle } from '../lib/shuffle';
import type { NameEntry } from '../types';

const SEED_KEY = 'babynames.seed.v1';
const INDEX_KEY = 'babynames.index.v1';

function getOrCreateSeed(): number {
  const existing = load<number | null>(SEED_KEY, null);
  if (typeof existing === 'number') return existing;
  const next = (Math.random() * 0xffffffff) >>> 0;
  save(SEED_KEY, next);
  return next;
}

export function useDeck(allNames: readonly NameEntry[], excludeIds: ReadonlySet<string>) {
  const [seed, setSeed] = useState<number>(() => getOrCreateSeed());
  const [index, setIndex] = useState<number>(() => load<number>(INDEX_KEY, 0));

  const shuffled = useMemo(
    () => seededShuffle(allNames, seed).filter((n) => !excludeIds.has(n.id)),
    // re-shuffle only when seed changes; exclusion of liked is handled at view-time below
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [seed, allNames],
  );

  // The deck the user actually sees: filtered + sliced from current index.
  const queue = useMemo(() => shuffled.slice(index), [shuffled, index]);

  // Ensure the top of the queue isn't an already-liked name (in case it was added since shuffle)
  const visibleQueue = useMemo(
    () => queue.filter((n) => !excludeIds.has(n.id)),
    [queue, excludeIds],
  );

  useEffect(() => {
    save(INDEX_KEY, index);
  }, [index]);

  const advance = useCallback(() => {
    setIndex((i) => i + 1);
  }, []);

  const reset = useCallback(() => {
    const next = (Math.random() * 0xffffffff) >>> 0;
    save(SEED_KEY, next);
    save(INDEX_KEY, 0);
    setSeed(next);
    setIndex(0);
  }, []);

  return {
    current: visibleQueue[0],
    upcoming: visibleQueue.slice(1, 3),
    remaining: visibleQueue.length,
    advance,
    reset,
  };
}
