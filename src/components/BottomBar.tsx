type Props = {
  onPass: () => void;
  onLike: () => void;
  onOpenHistory: () => void;
  likedCount: number;
  disabled?: boolean;
};

export function BottomBar({ onPass, onLike, onOpenHistory, likedCount, disabled }: Props) {
  return (
    <div className="flex items-center justify-center gap-5 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <CircleButton
        onClick={onPass}
        ariaLabel="Pass"
        disabled={disabled}
        className="bg-white dark:bg-[#241a2e] text-rose-500 dark:text-rose-300 ring-1 ring-rose-100 dark:ring-white/10"
        size={64}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="h-7 w-7">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </CircleButton>

      <CircleButton
        onClick={onOpenHistory}
        ariaLabel={`View liked names (${likedCount})`}
        className="bg-white/80 dark:bg-white/10 text-[#5b3b66] dark:text-[#f1e3ec] ring-1 ring-[#e8d8e8] dark:ring-white/10 relative"
        size={52}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z" />
        </svg>
        {likedCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 rounded-full bg-rose-500 text-white text-[11px] font-semibold flex items-center justify-center">
            {likedCount}
          </span>
        )}
      </CircleButton>

      <CircleButton
        onClick={onLike}
        ariaLabel="Like"
        disabled={disabled}
        className="bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow-lg shadow-rose-200"
        size={64}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
          <path d="M12 21s-7-4.35-9.5-9.04C.69 8.36 2.86 4 6.5 4c2.04 0 3.5 1.1 4.5 2.6C12 5.1 13.46 4 15.5 4 19.14 4 21.31 8.36 21.5 11.96 19 16.65 12 21 12 21z" />
        </svg>
      </CircleButton>
    </div>
  );
}

function CircleButton({
  children,
  onClick,
  ariaLabel,
  className = '',
  size = 56,
  disabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  ariaLabel: string;
  className?: string;
  size?: number;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      style={{ width: size, height: size }}
      className={`rounded-full flex items-center justify-center transition-transform duration-150 ease-out active:scale-[0.93] disabled:opacity-40 disabled:active:scale-100 ${className}`}
    >
      {children}
    </button>
  );
}
