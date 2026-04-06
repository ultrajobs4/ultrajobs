"use client";

import { useId, useState } from "react";
import { CGU_ULTRAJOBS_FR } from "@/lib/legal/cgu-ultrajobs-fr";

type CguAcceptanceProps = {
  accent: string;
  /** Nom du champ pour FormData (ex. admission) */
  name?: string;
  /** Si false, pas d’attribut required (formulaires démo non soumis) */
  required?: boolean;
};

export function CguAcceptance({
  accent,
  name = "acceptCgu",
  required = true,
}: CguAcceptanceProps) {
  const [open, setOpen] = useState(false);
  const modalTitleId = useId();

  return (
    <>
      <label className="flex cursor-pointer gap-3 text-sm text-[#D9D9D9]/80">
        <input
          type="checkbox"
          name={name}
          value="on"
          required={required}
          className="mt-1 size-4 shrink-0 accent-[#FF1F6D]"
        />
        <span>
          J’accepte les{" "}
          <button
            type="button"
            className="underline"
            style={{ color: accent }}
            onClick={() => setOpen(true)}
          >
            Conditions Générales d’Utilisation (CGU)
          </button>{" "}
          d’UltraJobs.
        </span>
      </label>

      {open ? (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal
            aria-labelledby={modalTitleId}
            className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl border border-white/10 bg-[#1E1E22] shadow-2xl"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 p-5">
              <h2
                id={modalTitleId}
                className="text-lg font-bold text-white"
              >
                CGU UltraJobs
              </h2>
              <button
                type="button"
                className="rounded-full border border-white/15 px-3 py-1 text-sm text-white"
                onClick={() => setOpen(false)}
              >
                Fermer
              </button>
            </div>
            <div className="overflow-y-auto p-5 text-sm leading-relaxed text-[#D9D9D9]/88 whitespace-pre-wrap">
              {CGU_ULTRAJOBS_FR}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
