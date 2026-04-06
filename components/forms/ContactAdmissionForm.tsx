"use client";

import { useActionState, useState } from "react";
import {
  admissionActionInitialState,
  submitAdmissionAction,
} from "@/app/actions/admission";
import { CguAcceptance } from "@/components/legal/CguAcceptance";
import { PhoneDialFields } from "@/components/forms/PhoneDialFields";
import { COUNTRIES_RESIDENCE } from "@/lib/countries-residence";
import type { AdmissionTopic } from "@/lib/schemas/admission";

const TOPICS: { value: AdmissionTopic; label: string }[] = [
  { value: "bootcamps", label: "UltraBootcamps" },
  { value: "hub", label: "Hub" },
  { value: "travel", label: "TravelBootcamps" },
  { value: "events", label: "Événements" },
];

const MESSAGE_PLACEHOLDER: Record<AdmissionTopic, string> = {
  bootcamps: "Programme souhaité, contexte professionnel, objectifs…",
  hub: "Niveau Hub visé, expérience, disponibilité…",
  travel: "Destination ou période souhaitée, contexte…",
  events: "Thématique ou type d’événement qui vous intéresse…",
};

export function ContactAdmissionForm() {
  const [state, formAction, pending] = useActionState(
    submitAdmissionAction,
    admissionActionInitialState,
  );
  const [topic, setTopic] = useState<AdmissionTopic>("bootcamps");

  const safeState = state ?? admissionActionInitialState;
  const fieldErrors = safeState.fieldErrors ?? {};

  const inputClass =
    "rounded-xl border border-white/10 bg-[#1E1E22] px-4 py-3 text-white outline-none placeholder:text-[#D9D9D9]/40 focus:border-[#FF1F6D]/50";
  const sel = `${inputClass} w-full appearance-none bg-[#1E1E22]`;
  const lbl =
    "mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#D9D9D9]/65";

  return (
    <form action={formAction} className="grid gap-4">
      <input type="hidden" name="topic" value={topic} />

      <div className="mb-2 flex flex-wrap gap-3">
        {TOPICS.map(({ value, label }) => {
          const isActive = topic === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setTopic(value)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? "bg-[#FF1F6D] text-white"
                  : "border border-white/10 bg-white/5 text-[#D9D9D9] hover:border-[#FF1F6D]/30"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {safeState.message ? (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            safeState.ok
              ? "border-[#FF1F6D]/30 bg-[#FF1F6D]/10 text-[#D9D9D9]"
              : "border-red-500/40 bg-red-500/10 text-[#D9D9D9]"
          }`}
          role="status"
        >
          {safeState.message}
        </div>
      ) : null}

      <div>
        <label htmlFor="fullName" className="sr-only">
          Nom complet
        </label>
        <input
          id="fullName"
          name="fullName"
          required
          autoComplete="name"
          className={`w-full ${inputClass}`}
          placeholder="Nom complet"
          aria-invalid={Boolean(fieldErrors.fullName)}
          aria-describedby={
            fieldErrors.fullName ? "err-fullName" : undefined
          }
        />
        {fieldErrors.fullName ? (
          <p id="err-fullName" className="mt-1 text-xs text-red-400">
            {fieldErrors.fullName}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" className="sr-only">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={`w-full ${inputClass}`}
          placeholder="Email"
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? "err-email" : undefined}
        />
        {fieldErrors.email ? (
          <p id="err-email" className="mt-1 text-xs text-red-400">
            {fieldErrors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label className={lbl} htmlFor="countryOfResidence">
          Pays de résidence *
        </label>
        <select
          id="countryOfResidence"
          name="countryOfResidence"
          className={sel}
          required
          defaultValue="CI"
          aria-invalid={Boolean(fieldErrors.countryOfResidence)}
          aria-describedby={
            fieldErrors.countryOfResidence ? "err-country" : undefined
          }
        >
          {COUNTRIES_RESIDENCE.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        {fieldErrors.countryOfResidence ? (
          <p id="err-country" className="mt-1 text-xs text-red-400">
            {fieldErrors.countryOfResidence}
          </p>
        ) : null}
      </div>

      <div>
        <PhoneDialFields
          label="Téléphone *"
          dialName="phoneDialCode"
          numberName="phoneLocal"
          dialId="adm-dial"
          numberId="adm-phone-local"
        />
        {fieldErrors.phoneDialCode ? (
          <p className="mt-1 text-xs text-red-400">
            {fieldErrors.phoneDialCode}
          </p>
        ) : null}
        {fieldErrors.phoneLocal ? (
          <p className="mt-1 text-xs text-red-400">{fieldErrors.phoneLocal}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          className={`min-h-[140px] w-full ${inputClass}`}
          placeholder={MESSAGE_PLACEHOLDER[topic]}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? "err-message" : undefined
          }
        />
        {fieldErrors.message ? (
          <p id="err-message" className="mt-1 text-xs text-red-400">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {fieldErrors.acceptCgu ? (
        <p className="text-xs text-red-400">{fieldErrors.acceptCgu}</p>
      ) : null}

      <CguAcceptance accent="#FF1F6D" name="acceptCgu" />

      <button
        type="submit"
        disabled={pending}
        className="flex items-center justify-center gap-2 rounded-xl bg-[#FF1F6D] px-5 py-4 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? (
          <>
            <span
              className="inline-block size-5 shrink-0 animate-spin rounded-full border-2 border-white/30 border-t-[#FF1F6D]"
              aria-hidden
            />
            Envoi en cours…
          </>
        ) : (
          "Envoyer ma demande"
        )}
      </button>
    </form>
  );
}

export default ContactAdmissionForm;
