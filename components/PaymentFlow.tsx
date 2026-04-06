"use client";

import { useCallback, useMemo, useState } from "react";
import { generatePaymentReference } from "@/lib/payment-reference";

type PayMethod = "paystack" | "wave";

export type PaymentFlowProps = {
  email: string;
  amountFCFA: number;
  reference?: string;
  metadata?: Record<string, string | number | boolean | null>;
  callbackUrl?: string;
  onSuccess?: (reference: string) => void;
  onClose?: () => void;
  className?: string;
};

function formatFcfa(n: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

export function PaymentFlow({
  email,
  amountFCFA,
  reference: referenceProp,
  metadata,
  callbackUrl,
  onSuccess,
  onClose,
  className = "",
}: PaymentFlowProps) {
  const [method, setMethod] = useState<PayMethod>("paystack");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reference = useMemo(
    () => referenceProp ?? generatePaymentReference(),
    [referenceProp],
  );

  const payPaystack = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/payment/paystack/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          amountFCFA,
          reference,
          metadata,
          callbackUrl,
        }),
      });
      const data = (await res.json()) as {
        authorizationUrl?: string;
        error?: string;
        reference?: string;
      };
      if (!res.ok) {
        throw new Error(data.error ?? "Échec de l’initialisation Paystack");
      }
      if (!data.authorizationUrl) {
        throw new Error("URL d’autorisation manquante");
      }
      const ref = data.reference ?? reference;
      onSuccess?.(ref);
      window.location.assign(data.authorizationUrl);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur de paiement");
      setLoading(false);
    }
  }, [email, amountFCFA, reference, metadata, callbackUrl, onSuccess]);

  const payWave = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/payment/wave/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountFCFA,
          clientReference: reference,
          email,
          metadata,
        }),
      });
      const data = (await res.json()) as {
        waveLaunchUrl?: string;
        error?: string;
        reference?: string;
      };
      if (!res.ok) {
        throw new Error(data.error ?? "Échec de l’initialisation Wave");
      }
      if (!data.waveLaunchUrl) {
        throw new Error("URL Wave manquante");
      }
      const ref = data.reference ?? reference;
      onSuccess?.(ref);
      window.location.assign(data.waveLaunchUrl);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur de paiement");
      setLoading(false);
    }
  }, [amountFCFA, reference, email, metadata, onSuccess]);

  const handlePay = useCallback(() => {
    if (method === "paystack") {
      void payPaystack();
    } else {
      void payWave();
    }
  }, [method, payPaystack, payWave]);

  return (
    <div
      className={`rounded-xl border border-white/10 bg-[#25252b] p-6 text-[#D9D9D9] ${className}`}
    >
      <p className="text-sm text-white/60">Montant à payer</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight text-white">
        {formatFcfa(amountFCFA)} <span className="text-base font-medium">FCFA</span>
      </p>

      <fieldset className="mt-6 space-y-3">
        <legend className="text-sm font-medium text-white/80">
          Méthode de paiement
        </legend>
        <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-white/10 p-3 has-[:checked]:border-[#FF1F6D]/60">
          <input
            type="radio"
            name="pay-method"
            checked={method === "paystack"}
            onChange={() => setMethod("paystack")}
            className="mt-1"
          />
          <span>
            <span className="font-medium text-white">Paystack</span>
            <span className="block text-sm text-white/55">
              Carte, Mobile Money, Virement
            </span>
          </span>
        </label>
        <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-white/10 p-3 has-[:checked]:border-[#FF1F6D]/60">
          <input
            type="radio"
            name="pay-method"
            checked={method === "wave"}
            onChange={() => setMethod("wave")}
            className="mt-1"
          />
          <span>
            <span className="font-medium text-white">Wave</span>
            <span className="block text-sm text-white/55">
              Wave Money Côte d’Ivoire
            </span>
          </span>
        </label>
      </fieldset>

      {error ? (
        <p className="mt-4 text-sm text-red-400" role="alert">
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handlePay}
          disabled={loading}
          className="inline-flex min-h-11 min-w-[160px] items-center justify-center rounded-lg bg-[#FF1F6D] px-5 font-semibold text-white transition hover:bg-[#e01a60] disabled:opacity-60"
        >
          {loading ? "Redirection…" : "Payer maintenant"}
        </button>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/20 px-5 text-sm font-medium text-white/80 hover:bg-white/5 disabled:opacity-60"
          >
            Annuler
          </button>
        ) : null}
      </div>
    </div>
  );
}
