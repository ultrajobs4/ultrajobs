"use client";

import type { HubPlan } from "@/lib/content/home-catalog";

export interface HubCardProps {
  plan: HubPlan;
  headingClassName: string;
}

export function HubCard({ plan, headingClassName }: HubCardProps) {
  return (
    <article
      className={`rounded-3xl border p-6 backdrop-blur-md ${
        plan.popular
          ? "border-[#FF1F6D]/40 bg-[#FF1F6D]/10"
          : "border-white/10 bg-white/5"
      }`}
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <h3 className={`${headingClassName} text-2xl font-bold text-white`}>
          {plan.name}
        </h3>
        {plan.popular ? (
          <span className="shrink-0 rounded-full bg-[#FF1F6D] px-3 py-1 text-xs font-semibold text-white">
            Populaire
          </span>
        ) : null}
      </div>

      <p className="text-lg font-semibold text-white">{plan.monthly}</p>
      <p className="mt-1 text-sm text-[#D9D9D9]/65">{plan.yearly}</p>

      <div className="mt-6">
        <p className="mb-3 text-sm font-semibold text-[#FF1F6D]">
          Avantages
        </p>
        <ul className="space-y-2 text-sm text-[#D9D9D9]/80">
          {plan.benefits.map((benefit) => (
            <li key={benefit}>• {benefit}</li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <p className="mb-3 text-sm font-semibold text-[#FF1F6D]">Rôles</p>
        <div className="flex flex-wrap gap-2">
          {plan.roles.map((role) => (
            <span
              key={role}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#D9D9D9]/75"
            >
              {role}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default HubCard;
