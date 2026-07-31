import { motion, useReducedMotion } from "motion/react";

type ProgressTrackProps = {
  percentage: number;
  label: string;
  animate?: boolean;
};

export function ProgressTrack({ percentage, label, animate = false }: ProgressTrackProps) {
  const shouldReduceMotion = useReducedMotion();
  const boundedPercentage = Math.min(Math.max(percentage, 0), 100);

  return (
    <div
      aria-label={label}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={boundedPercentage}
      className="relative h-1.5 w-full overflow-hidden rounded-[2px] bg-surface-muted"
      role="progressbar"
    >
      {animate && !shouldReduceMotion ? (
        <motion.div
          animate={{ width: `${boundedPercentage}%` }}
          className="h-full rounded-[2px] bg-accent"
          initial={false}
          transition={{ duration: 0.45, ease: "easeOut" }}
        />
      ) : (
        <div className="h-full rounded-[2px] bg-accent" style={{ width: `${boundedPercentage}%` }} />
      )}
    </div>
  );
}
