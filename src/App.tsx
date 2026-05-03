import { useEffect, useMemo, useState } from 'react';
import girlNames from './data/girl-names.json';
import { BottomBar } from './components/BottomBar';
import { CardStack, type Decision } from './components/CardStack';
import { EmptyState } from './components/EmptyState';
import { HistorySheet } from './components/HistorySheet';
import { ThemeToggle } from './components/ThemeToggle';
import { useDarkMode } from './hooks/useDarkMode';
import { useDeck } from './hooks/useDeck';
import { useLikedNames } from './hooks/useLikedNames';
import type { NameEntry } from './types';

const ALL_NAMES = girlNames as NameEntry[];

export default function App() {
  const { liked, add, remove } = useLikedNames();
  const excludeIds = useMemo(() => new Set(liked.map((l) => l.id)), [liked]);
  const { current, upcoming, advance, reset } = useDeck(ALL_NAMES, excludeIds);
  const { isDark, toggle: toggleTheme } = useDarkMode();

  const [trigger, setTrigger] = useState<Decision | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (historyOpen) return;
      if (e.key === 'ArrowRight') setTrigger('like');
      else if (e.key === 'ArrowLeft') setTrigger('pass');
      else if (e.key.toLowerCase() === 'h') setHistoryOpen(true);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [historyOpen]);

  const handleDecision = (entry: NameEntry, decision: Decision) => {
    if (decision === 'like') add(entry);
    advance();
  };

  return (
    <div className="min-h-full flex flex-col bg-[#fdf6f9] dark:bg-[#14101a] transition-colors duration-300 ease-out">
      <header className="pt-[max(1rem,env(safe-area-inset-top))] px-5 pb-2 flex items-center justify-between">
        <span className="h-9 w-9" aria-hidden />
        <h1 className="font-display text-[22px] tracking-tight text-[#2a1f3a] dark:text-[#f1e3ec]">
          little <span className="italic text-rose-400 dark:text-rose-300">names</span>
        </h1>
        <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
      </header>

      <main className="flex-1 flex items-center justify-center px-5 py-4">
        {current ? (
          <CardStack
            current={current}
            upcoming={upcoming}
            onDecision={handleDecision}
            triggerDecision={trigger}
            clearTrigger={() => setTrigger(null)}
          />
        ) : (
          <EmptyState
            likedCount={liked.length}
            onReset={reset}
            onOpenHistory={() => setHistoryOpen(true)}
          />
        )}
      </main>

      <BottomBar
        onPass={() => setTrigger('pass')}
        onLike={() => setTrigger('like')}
        onOpenHistory={() => setHistoryOpen(true)}
        likedCount={liked.length}
        disabled={!current}
      />

      <HistorySheet
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        liked={liked}
        onRemove={remove}
      />
    </div>
  );
}
