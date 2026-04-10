"use client";

import { useMemo, useState } from "react";

export function ContactAdmissionForm() {
  const [pending, setPending] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEmailValid = useMemo(() => {
    const v = email.trim();
    if (!v) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }, [email]);

  const isPhoneValid = useMemo(() => {
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 8;
  }, [phone]);

  const canSubmit =
    fullName.trim().length >= 2 &&
    isEmailValid &&
    isPhoneValid &&
    accepted &&
    !pending;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);

        if (!canSubmit) {
          setError("Merci de compléter tous les champs obligatoires.");
          return;
        }

        setPending(true);
        try {
          const subject = encodeURIComponent("Demande d’admission UltraJobs");
          const body = encodeURIComponent(
            `Nom & prénom: ${fullName.trim()}\nEmail: ${email.trim()}\nTéléphone: ${phone.trim()}\n\nMessage:\n${message.trim()}`,
          );

          window.location.href = `mailto:hello@ultrajobs.pro?subject=${subject}&body=${body}`;
        } finally {
          setPending(false);
        }
      }}
      className="grid gap-4"
    >
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#D9D9D9]/65">
          Nom complet
        </label>
        <input
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#1E1E22] px-4 py-3.5 text-[15px] text-white outline-none placeholder:text-[#D9D9D9]/35 focus:border-[#FF1F6D]/45"
          placeholder="Ex: Awa Koné"
          autoComplete="name"
          required
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#D9D9D9]/65">
          Email
        </label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#1E1E22] px-4 py-3.5 text-[15px] text-white outline-none placeholder:text-[#D9D9D9]/35 focus:border-[#FF1F6D]/45"
          placeholder="Ex: hello@exemple.com"
          autoComplete="email"
          inputMode="email"
          required
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#D9D9D9]/65">
          Téléphone / WhatsApp
        </label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#1E1E22] px-4 py-3.5 text-[15px] text-white outline-none placeholder:text-[#D9D9D9]/35 focus:border-[#FF1F6D]/45"
          placeholder="Ex: 07 08 19 07 91"
          autoComplete="tel"
          inputMode="tel"
          required
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#D9D9D9]/65">
          Message (optionnel)
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="min-h-[120px] w-full resize-y rounded-xl border border-white/10 bg-[#1E1E22] px-4 py-3.5 text-[15px] text-white outline-none placeholder:text-[#D9D9D9]/35 focus:border-[#FF1F6D]/45"
          placeholder="Décris brièvement ton objectif et le programme visé."
        />
      </div>

      <label className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#D9D9D9]/80">
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="mt-1"
          required
        />
        <span>J’accepte d’être recontacté par UltraJobs.</span>
      </label>

      {error ? (
        <p className="text-sm font-medium text-[#FF1F6D]">{error}</p>
      ) : null}

      <button
        type="submit"
        disabled={!canSubmit}
        className="rounded-xl bg-[#FF1F6D] px-6 py-4 font-semibold text-white transition enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? "Ouverture…" : "Envoyer"}
      </button>
    </form>
  );
}