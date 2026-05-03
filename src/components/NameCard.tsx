import { gradientFor } from '../lib/gradients';
import type { NameEntry } from '../types';

type Props = {
  entry: NameEntry;
};

export function NameCard({ entry }: Props) {
  return (
    <div
      role="article"
      aria-label={entry.name}
      className="relative h-full w-full overflow-hidden rounded-[32px] shadow-[0_20px_60px_-20px_rgba(80,30,80,0.35)] dark:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center px-8 select-none"
      style={{ background: gradientFor(entry.id) }}
    >
      <Sparkle className="absolute top-8 right-8 h-10 w-10 opacity-30 text-white" />
      <Sparkle className="absolute bottom-12 left-8 h-6 w-6 opacity-25 text-white" />
      <Sparkle className="absolute top-1/3 left-10 h-4 w-4 opacity-20 text-white" />

      <div className="flex flex-col items-center text-center gap-5 max-w-full">
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5b3b66]/70">
          {entry.origin}
        </span>
        <h1 className="font-display font-medium text-[64px] leading-[0.95] tracking-tight text-[#2a1f3a] break-words max-w-full">
          {entry.name}
        </h1>
        <p className="font-body text-[15px] leading-relaxed text-[#5b3b66] max-w-[26ch]">
          {entry.meaning}
        </p>
      </div>
    </div>
  );
}

function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 0c.4 5.7 4.3 9.6 12 12-7.7 2.4-11.6 6.3-12 12-.4-5.7-4.3-9.6-12-12C7.7 9.6 11.6 5.7 12 0z" />
    </svg>
  );
}
