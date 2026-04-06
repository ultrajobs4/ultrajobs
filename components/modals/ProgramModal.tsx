"use client";

import type { BootcampProgram } from "@/lib/content/home-catalog";

export interface ProgramModalProps {
  program: BootcampProgram;
  headingClassName: string;
  onClose: () => void;
  onRequestAdmission: () => void;
}

export function ProgramModal({
  program,
  headingClassName,
  onClose,
  onRequestAdmission,
}: ProgramModalProps) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
    >
      <div className="w-full max-w-2xl rounded-[28px] border border-white/10 bg-[#1E1E22] p-6 shadow-2xl">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-[#FF1F6D]">{program.level}</p>
            <h3
              id="program-modal-title"
              className={`${headingClassName} mt-2 text-3xl font-bold text-white`}
            >
              {program.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/10 px-3 py-2 text-sm text-[#D9D9D9] transition hover:bg-white/5"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        <p className="text-lg font-semibold text-white">{program.price}</p>
        <p className="mt-4 leading-8 text-[#D9D9D9]/80">{program.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {program.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#D9D9D9]/70"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onRequestAdmission}
            className="rounded-xl bg-[#FF1F6D] px-5 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Demander une admission
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 px-5 py-3 font-semibold text-[#D9D9D9] transition hover:bg-white/5"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProgramModal;
