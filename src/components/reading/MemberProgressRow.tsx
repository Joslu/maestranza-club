import { motion, useReducedMotion } from "motion/react";
import type { MemberProgress } from "../../data/mockData";
import { getReadingPercentage } from "../../data/mockData";
import { ProgressTrack } from "../ui/ProgressTrack";

type MemberProgressRowProps = {
  member: MemberProgress;
  totalPages: number;
};

export function MemberProgressRow({ member, totalPages }: MemberProgressRowProps) {
  const shouldReduceMotion = useReducedMotion();
  const percentage = getReadingPercentage(member.currentPage, totalPages);
  const Wrapper = shouldReduceMotion ? "div" : motion.div;

  return (
    <Wrapper
      className="grid gap-3 border-b border-border py-5 last:border-b-0 sm:grid-cols-[180px_1fr_120px] sm:items-center"
      layout={!shouldReduceMotion}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-[4px] border border-border bg-background text-sm font-semibold">
          {member.initials}
        </span>
        <span className="truncate font-medium">{member.name}</span>
      </div>
      <div className="relative flex items-center">
        <ProgressTrack animate label={`${member.name} ha leído ${percentage} por ciento`} percentage={percentage} />
        {!shouldReduceMotion ? (
          <motion.span
            animate={{ left: `${percentage}%` }}
            aria-hidden="true"
            className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-surface bg-accent"
            initial={false}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-surface bg-accent"
            style={{ left: `${percentage}%` }}
          />
        )}
      </div>
      <div className="flex items-center justify-between gap-4 text-sm text-muted sm:justify-end">
        <span><span aria-hidden="true" className="mr-1 opacity-70">📄</span>Página {member.currentPage}</span>
        <span className="font-semibold text-foreground">{percentage}%</span>
      </div>
    </Wrapper>
  );
}
