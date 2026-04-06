"use client";

import type { BootcampProgram } from "@/lib/content/home-catalog";

export interface ProgramCardProps {
  program: BootcampProgram;
  headingClassName: string;
  onOpenDetails: (program: BootcampProgram) => void;
}

export function ProgramCard({
  program,
  headingClassName,
  onOpenDetails,
}: ProgramCardProps) {
  return (
    <article
      id={program.id}
      className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-[#FF1F6D]/15 px-3 py-1 text-xs font-semibold text-[#FF1F6D]">
          {program.level}
        </span>
        <span className="text-sm text-[#D9D9D9]/60">{program.duration}</span>
      </div>

      <h3 className={`${headingClassName} text-2xl font-bold text-white`}>
        {program.title}
      </h3>

      <p className="mt-3 text-lg font-semibold text-[#D9D9D9]">
        {program.price}
      </p>

      <p className="mt-4 text-sm leading-7 text-[#D9D9D9]/75">
        {program.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {program.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#D9D9D9]/75"
          >
            {tag}
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onOpenDetails(program)}
        className="mt-6 rounded-xl bg-[#FF1F6D] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
      >
        Voir le programme
      </button>
    </article>
  );
}

export default ProgramCard;
