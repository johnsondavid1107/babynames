import { AnimatePresence, motion } from 'framer-motion';
import type { LikedEntry } from '../types';

type Props = {
  open: boolean;
  onClose: () => void;
  liked: LikedEntry[];
  onRemove: (id: string) => void;
};

export function HistorySheet({ open, onClose, liked, onRemove }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/30 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed left-0 right-0 bottom-0 z-50 max-h-[85vh] rounded-t-[28px] bg-[#fffafc] dark:bg-[#1d1626] shadow-[0_-10px_40px_-10px_rgba(80,30,80,0.25)] dark:shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.4 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 500) onClose();
            }}
          >
            <div className="flex justify-center pt-3 pb-1">
              <div className="h-1.5 w-12 rounded-full bg-[#e8d8e8] dark:bg-white/15" />
            </div>
            <div className="px-6 pt-2 pb-4 flex items-baseline justify-between">
              <h2 className="font-display text-2xl text-[#2a1f3a] dark:text-[#f1e3ec]">
                {liked.length === 0
                  ? 'No favorites yet'
                  : `${liked.length} ${liked.length === 1 ? 'name' : 'names'} you love`}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="text-[#5b3b66] dark:text-[#f1e3ec]/80 text-sm font-medium active:scale-95 transition-transform duration-150 ease-out"
                aria-label="Close"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pb-8">
              {liked.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center text-[#5b3b66]/70 dark:text-[#f1e3ec]/60">
                  <p className="text-sm max-w-[26ch]">
                    Swipe right on names you love and they will appear here.
                  </p>
                </div>
              ) : (
                <ul className="flex flex-col gap-2">
                  {liked.map((entry, i) => (
                    <motion.li
                      key={entry.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: Math.min(i * 0.04, 0.25),
                        duration: 0.25,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="flex items-center gap-3 rounded-2xl bg-white dark:bg-white/[0.04] px-4 py-3 ring-1 ring-[#f1e3ec] dark:ring-white/10"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="font-display text-2xl text-[#2a1f3a] dark:text-[#f1e3ec] leading-tight truncate">
                          {entry.name}
                        </div>
                        <div className="text-xs text-[#5b3b66]/80 dark:text-[#f1e3ec]/60 mt-0.5 truncate">
                          <span className="uppercase tracking-wider">{entry.origin}</span>
                          <span className="mx-1.5">·</span>
                          {entry.meaning}
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${entry.name}`}
                        onClick={() => onRemove(entry.id)}
                        className="shrink-0 h-9 w-9 rounded-full bg-[#fdf0f4] dark:bg-rose-500/15 text-[#a14e6b] dark:text-rose-300 flex items-center justify-center active:scale-90 transition-transform duration-150 ease-out"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4">
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
