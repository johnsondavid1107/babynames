type Props = {
  likedCount: number;
  onReset: () => void;
  onOpenHistory: () => void;
};

export function EmptyState({ likedCount, onReset, onOpenHistory }: Props) {
  return (
    <div className="w-full max-w-[380px] aspect-[3/4.5] mx-auto rounded-[32px] bg-gradient-to-br from-[#fde2e4] via-[#fad2e1] to-[#e2c2f5] flex flex-col items-center justify-center text-center px-8 shadow-[0_20px_60px_-20px_rgba(80,30,80,0.35)]">
      <div className="font-display text-[44px] leading-tight text-[#2a1f3a]">
        That's every name.
      </div>
      <p className="mt-4 text-[#5b3b66] max-w-[24ch]">
        {likedCount > 0
          ? `You loved ${likedCount} ${likedCount === 1 ? 'name' : 'names'}.`
          : 'Start over to discover them again.'}
      </p>
      <div className="mt-8 flex flex-col gap-3 w-full max-w-[220px]">
        {likedCount > 0 && (
          <button
            type="button"
            onClick={onOpenHistory}
            className="rounded-full bg-white text-[#2a1f3a] py-3 font-medium active:scale-[0.97] transition-transform duration-150 ease-out"
          >
            View favorites
          </button>
        )}
        <button
          type="button"
          onClick={onReset}
          className="rounded-full bg-gradient-to-br from-rose-400 to-pink-500 text-white py-3 font-medium shadow-md active:scale-[0.97] transition-transform duration-150 ease-out"
        >
          Start over
        </button>
      </div>
    </div>
  );
}
