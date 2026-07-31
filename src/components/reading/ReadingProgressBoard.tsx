import type { MemberProgress } from "../../data/mockData";
import { getReadingPercentage } from "../../data/mockData";
import { MemberProgressRow } from "./MemberProgressRow";

type ReadingProgressBoardProps = {
  members: MemberProgress[];
  totalPages: number;
};

export function ReadingProgressBoard({ members, totalPages }: ReadingProgressBoardProps) {
  const sortedMembers = [...members].sort((first, second) => {
    const pageDifference = second.currentPage - first.currentPage;
    return pageDifference === 0 ? first.name.localeCompare(second.name) : pageDifference;
  });

  const averageProgress = Math.round(
    sortedMembers.reduce(
      (total, member) => total + getReadingPercentage(member.currentPage, totalPages),
      0,
    ) / sortedMembers.length,
  );

  return (
    <section className="rounded-[4px] border border-border bg-surface p-5 sm:p-7" aria-labelledby="avance-grupal">
      <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Avance compartido</p>
          <h2 id="avance-grupal" className="mt-3 font-sans text-4xl font-semibold leading-[1.05]">
            El grupo en esta lectura
          </h2>
        </div>
        <p className="text-sm text-muted">Promedio del club: {averageProgress}%</p>
      </div>
      <div>
        {sortedMembers.map((member) => (
          <MemberProgressRow key={member.id} member={member} totalPages={totalPages} />
        ))}
      </div>
    </section>
  );
}
