import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef } from 'react';
import type { NameEntry } from '../types';
import { NameCard } from './NameCard';

export type Decision = 'like' | 'pass';

type Props = {
  current: NameEntry | undefined;
  upcoming: NameEntry[];
  onDecision: (entry: NameEntry, decision: Decision) => void;
  triggerDecision: Decision | null;
  clearTrigger: () => void;
};

export function CardStack({
  current,
  upcoming,
  onDecision,
  triggerDecision,
  clearTrigger,
}: Props) {
  const visible = current ? [current, ...upcoming.slice(0, 2)] : [];

  return (
    <div className="relative w-full max-w-[380px] aspect-[3/4.5] mx-auto">
      <AnimatePresence initial={false}>
        {visible.map((entry, idx) => (
          <StackedCard
            key={entry.id}
            entry={entry}
            depth={idx}
            isTop={idx === 0}
            triggerDecision={idx === 0 ? triggerDecision : null}
            onTriggerHandled={clearTrigger}
            onDecision={(d) => onDecision(entry, d)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

const SWIPE_DISTANCE_THRESHOLD = 110;
const SWIPE_VELOCITY_THRESHOLD = 500;

type StackedCardProps = {
  entry: NameEntry;
  depth: number;
  isTop: boolean;
  triggerDecision: Decision | null;
  onTriggerHandled: () => void;
  onDecision: (decision: Decision) => void;
};

function StackedCard({
  entry,
  depth,
  isTop,
  triggerDecision,
  onTriggerHandled,
  onDecision,
}: StackedCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-18, 0, 18]);
  const likeOpacity = useTransform(x, [0, 60, 140], [0, 0.5, 1]);
  const nopeOpacity = useTransform(x, [-140, -60, 0], [1, 0.5, 0]);
  const exitedRef = useRef(false);

  const targetScale = 1 - depth * 0.04;
  const targetY = depth * 12;

  const flyOff = (direction: Decision) => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    const target =
      direction === 'like' ? 1.4 * window.innerWidth : -1.4 * window.innerWidth;
    animate(x, target, {
      type: 'spring',
      stiffness: 260,
      damping: 28,
      restDelta: 1,
    }).then(() => {
      onDecision(direction);
    });
  };

  useEffect(() => {
    if (isTop && triggerDecision) {
      flyOff(triggerDecision);
      onTriggerHandled();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggerDecision, isTop]);

  return (
    <motion.div
      className="absolute inset-0 will-change-transform touch-none"
      style={{
        x,
        rotate: isTop ? rotate : 0,
        zIndex: 10 - depth,
      }}
      initial={{ scale: targetScale - 0.04, y: targetY + 14, opacity: 0 }}
      animate={{ scale: targetScale, y: targetY, opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      drag={isTop ? 'x' : false}
      dragElastic={0.7}
      dragConstraints={{ left: 0, right: 0 }}
      whileDrag={{ cursor: 'grabbing' }}
      onDragEnd={(_, info) => {
        const { offset, velocity } = info;
        if (
          offset.x > SWIPE_DISTANCE_THRESHOLD ||
          velocity.x > SWIPE_VELOCITY_THRESHOLD
        ) {
          flyOff('like');
        } else if (
          offset.x < -SWIPE_DISTANCE_THRESHOLD ||
          velocity.x < -SWIPE_VELOCITY_THRESHOLD
        ) {
          flyOff('pass');
        } else {
          animate(x, 0, { type: 'spring', stiffness: 400, damping: 32 });
        }
      }}
    >
      <NameCard entry={entry} />

      {isTop && (
        <>
          <motion.div
            className="pointer-events-none absolute top-10 left-8 -rotate-12 rounded-2xl border-[3px] border-emerald-500 px-4 py-2 text-emerald-600 text-2xl font-bold tracking-wider"
            style={{ opacity: likeOpacity }}
          >
            LOVE
          </motion.div>
          <motion.div
            className="pointer-events-none absolute top-10 right-8 rotate-12 rounded-2xl border-[3px] border-rose-500 px-4 py-2 text-rose-600 text-2xl font-bold tracking-wider"
            style={{ opacity: nopeOpacity }}
          >
            PASS
          </motion.div>
        </>
      )}
    </motion.div>
  );
}
