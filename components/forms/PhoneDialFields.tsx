"use client";

import { PHONE_DIAL_CODES } from "@/lib/phone-dial-codes";

const inp =
  "w-full rounded-xl border border-white/10 bg-[#1E1E22] px-4 py-3 text-sm text-white outline-none placeholder:text-[#D9D9D9]/35 focus:border-[#FF1F6D]/45";
const sel = `${inp} appearance-none bg-[#1E1E22]`;
const lbl =
  "mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#D9D9D9]/65";

type PhoneDialFieldsProps = {
  dialName: string;
  numberName: string;
  label: string;
  numberId: string;
  dialId: string;
  required?: boolean;
  defaultDial?: string;
};

export function PhoneDialFields({
  dialName,
  numberName,
  label,
  numberId,
  dialId,
  required = true,
  defaultDial = "225",
}: PhoneDialFieldsProps) {
  return (
    <div>
      <span className={lbl}>{label}</span>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-2">
        <div>
          <label className="sr-only" htmlFor={dialId}>
            Indicatif pays
          </label>
          <select
            id={dialId}
            name={dialName}
            className={sel}
            defaultValue={defaultDial}
            aria-label="Indicatif téléphonique"
          >
            {PHONE_DIAL_CODES.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="sr-only" htmlFor={numberId}>
            Numéro sans indicatif
          </label>
          <input
            id={numberId}
            name={numberName}
            type="tel"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="tel-national"
            className={inp}
            required={required}
            placeholder="Numéro (sans indicatif)"
            onInput={(e) => {
              const el = e.currentTarget;
              const next = el.value.replace(/\D/g, "");
              if (el.value !== next) el.value = next;
            }}
          />
        </div>
      </div>
    </div>
  );
}
