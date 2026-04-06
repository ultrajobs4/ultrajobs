"use client";

import { Logo } from "@/components/Logo";
import {
  INCUBATION_OFFERS,
  ULTRA_LABS_OFFER,
} from "@/lib/incubation-data";
import type { IncubationOffer } from "@/lib/incubation-data";
import { PROGRAM_LANGUAGE_OPTIONS } from "@/lib/program-language-options";
import {
  ANNUAL_AGENDA,
  APPLICATIONS_GROUPS,
  APPLICATIONS_INTRO,
  BOOTCAMPS_LANGUES_GROUPS,
  BOOTCAMPS_LANGUES_INTRO,
  BOOTCAMP_LEVEL_HEADERS,
  ECOSYSTEM_FORMATIONS,
  getAdmissionBootcampLabels,
  getAdmissionLanguesBootcampLabels,
  getProgrammeDetails,
  MANAGER_FORMATIONS,
  SPECIALIST_FORMATIONS,
  VISIONPRENEUR_FORMATIONS,
  type BootcampFormation,
  type BootcampTabKey,
  type ProgrammeModalDetails,
} from "@/lib/ultrajobs-home-data";
import { COUNTRIES_RESIDENCE } from "@/lib/countries-residence";
import { CguAcceptance } from "@/components/legal/CguAcceptance";
import { PhoneDialFields } from "@/components/forms/PhoneDialFields";
import { sora } from "@/lib/fonts";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const BG = "#1E1E22";
const ACCENT = "#FF1F6D";
const TEXT = "#D9D9D9";
const NAV_H = 66;
const SCROLL_OFFSET = NAV_H + 56;

const inp =
  "w-full rounded-xl border border-white/10 bg-[#1E1E22] px-4 py-3 text-sm text-white outline-none placeholder:text-[#D9D9D9]/35 focus:border-[#FF1F6D]/45";
const sel = `${inp} appearance-none bg-[#1E1E22]`;
const lbl =
  "mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#D9D9D9]/65";

type HubOffer = {
  id: string;
  title: string;
  monthly: string;
  yearly: string;
  popular?: boolean;
  benefits: string[];
  roles: string[];
};

type TabId =
  | "ecosystem"
  | "applications"
  | "langues"
  | "specialist"
  | "manager"
  | "visionpreneur"
  | "events";

type ProgrammeFamily = "UltraBootcamps" | "UltraJobs Hub" | "TravelBootcamps";

const TABS: { id: TabId; label: string; scrollId: string }[] = [
  { id: "ecosystem", label: "ECOSYSTEM", scrollId: "section-bootcamp-tab-panel" },
  {
    id: "applications",
    label: "APPLICATIONS",
    scrollId: "section-bootcamp-tab-panel",
  },
  {
    id: "langues",
    label: "LANGUES",
    scrollId: "section-bootcamp-tab-panel",
  },
  { id: "specialist", label: "SPECIALIST", scrollId: "section-bootcamp-tab-panel" },
  { id: "manager", label: "MANAGER", scrollId: "section-bootcamp-tab-panel" },
  {
    id: "visionpreneur",
    label: "VISIONPRENEUR",
    scrollId: "section-bootcamp-tab-panel",
  },
  { id: "events", label: "ÉVÉNEMENTS", scrollId: "section-agenda" },
];

const HUB_OFFERS: HubOffer[] = [
  {
    id: "hub-specialist",
    title: "Specialist",
    monthly: "38 250 FCFA / mois",
    yearly: "390 150 FCFA / an",
    benefits: [
      "Accès Hub & réseau actif",
      "2 bootcamps au choix",
      "Missions & closing encadrés",
    ],
    roles: ["Business developer", "Formateur", "Consultant"],
  },
  {
    id: "hub-manager",
    title: "Manager",
    monthly: "63 250 FCFA / mois",
    yearly: "645 150 FCFA / an",
    popular: true,
    benefits: [
      "Périmètre Specialist étendu",
      "Missions à responsabilité",
      "Événements prioritaires",
    ],
    roles: ["Chef de projet", "Coach", "Lead commercial"],
  },
  {
    id: "hub-visionpreneur",
    title: "Visionpreneur",
    monthly: "55 250 FCFA / mois",
    yearly: "563 550 FCFA / an",
    benefits: [
      "Rôles stratégiques",
      "Cercles restreints",
      "Visibilité internationale",
    ],
    roles: ["Advisor", "Ambassadeur", "Leader communauté"],
  },
];

const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1));
const MONTHS_BIRTH = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
];
const YEARS_BIRTH = Array.from({ length: 60 }, (_, i) =>
  String(new Date().getFullYear() - 18 - i),
);

function scrollToId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
}

function Reveal({
  children,
  className = "",
  id,
  isSection,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  isSection?: boolean;
}) {
  const [on, setOn] = useState(() => !id);
  const ref = useRef<HTMLDivElement | null>(null);
  const refSection = useRef<HTMLElement>(null);

  /** Affiche tout de suite le contenu déjà dans la fenêtre (évite page « vide » si l’IO ne tire pas). */
  useLayoutEffect(() => {
    if (!id) return;
    const node = isSection ? refSection.current : ref.current;
    if (!node) return;
    const rootH =
      typeof window !== "undefined" ? window.innerHeight : 0;
    if (rootH <= 0) return;
    const r = node.getBoundingClientRect();
    const margin = rootH * 0.08;
    const visible =
      r.top < rootH - margin && r.bottom > margin && r.height > 0;
    if (visible) {
      setOn(true);
    }
  }, [id, isSection]);

  useEffect(() => {
    if (!id) return;
    const node = isSection ? refSection.current : ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [id, isSection]);

  /** Filet de sécurité : ne pas laisser le contenu masqué indéfiniment. */
  useEffect(() => {
    if (!id || on) return;
    const t = window.setTimeout(() => setOn(true), 2500);
    return () => window.clearTimeout(t);
  }, [id, on]);

  const cls = `transition-all duration-700 ease-out motion-reduce:transition-none ${
    on ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
  } ${className}`;

  if (isSection) {
    return (
      <section ref={refSection} id={id} className={cls}>
        {children}
      </section>
    );
  }
  return (
    <div ref={ref} id={id} className={cls}>
      {children}
    </div>
  );
}

function IconGlobe(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden>
      <path
        d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
function IconPlane(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden>
      <path
        d="M10.5 19.5 12 12l-7.5-4.5L21 3l-1.5 16.5-9-3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m12 12 9 7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
function IconSpark(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden>
      <path
        d="m12 3 1.8 5.5h5.7l-4.6 3.3 1.8 5.5L12 14.9 7.3 17.3l1.8-5.5L4.5 8.5h5.7L12 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FormationCard({
  formation,
  heading,
  onProgramme,
  onAdmission,
  admissionLabel = "Demande d’admission",
}: {
  formation: BootcampFormation;
  heading: string;
  onProgramme: () => void;
  onAdmission: () => void;
  admissionLabel?: string;
}) {
  return (
    <article className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-lg backdrop-blur-md transition hover:border-white/18">
      <h4
        className={`${heading} text-base font-bold leading-snug text-white md:text-lg`}
      >
        {formation.name}
      </h4>
      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-white/10 pt-4">
        <p className="text-lg font-bold" style={{ color: ACCENT }}>
          {formation.priceLabel}
        </p>
        <p className="text-xs font-semibold uppercase tracking-wide text-[#D9D9D9]/50">
          Volume horaire : {formation.hoursLabel}
        </p>
      </div>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={onProgramme}
          className="flex-1 rounded-xl border border-white/15 py-2.5 text-center text-xs font-bold uppercase tracking-wide text-white transition hover:bg-white/5"
        >
          Programme
        </button>
        <button
          type="button"
          onClick={onAdmission}
          className="flex-1 rounded-xl py-2.5 text-center text-xs font-bold uppercase tracking-wide text-white transition hover:opacity-90"
          style={{ backgroundColor: ACCENT }}
        >
          {admissionLabel}
        </button>
      </div>
    </article>
  );
}

function BootcampTabPanel({
  tab,
  heading,
  onOpenProgramme,
  onOpenAdmission,
}: {
  tab: BootcampTabKey;
  heading: string;
  onOpenProgramme: (
    f: BootcampFormation,
    applicationGroupTitle?: string,
  ) => void;
  onOpenAdmission: (f: BootcampFormation, applicationGroupTitle?: string) => void;
}) {
  const meta = BOOTCAMP_LEVEL_HEADERS[tab];

  return (
    <div className="space-y-10">
      <header className="border-b border-white/10 pb-8">
        <p
          className="text-xs font-bold uppercase tracking-[0.28em]"
          style={{ color: ACCENT }}
        >
          Les bootcamps
        </p>
        <h3
          className={`${heading} mt-3 text-2xl font-extrabold leading-tight text-white md:text-4xl md:leading-tight`}
        >
          {meta.title}
        </h3>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#D9D9D9]/75 md:text-base">
          {meta.rangeLabel}
        </p>
      </header>

      {tab === "applications" ? (
        <div className="space-y-12">
          <p className="max-w-3xl text-sm leading-relaxed text-[#D9D9D9]/80 md:text-[15px] md:leading-relaxed">
            {APPLICATIONS_INTRO}
          </p>
          {APPLICATIONS_GROUPS.map((group) => (
            <div key={group.title}>
              <h4
                className={`${heading} flex items-center gap-2 text-lg font-bold text-white md:text-xl`}
              >
                {group.emoji ? <span aria-hidden>{group.emoji}</span> : null}
                {group.title}
              </h4>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {group.formations.map((f) => (
                  <FormationCard
                    key={f.id}
                    formation={f}
                    heading={heading}
                    onProgramme={() => onOpenProgramme(f, group.title)}
                    onAdmission={() => onOpenAdmission(f, group.title)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : tab === "langues" ? (
        <div className="space-y-12">
          <p className="max-w-3xl text-sm leading-relaxed text-[#D9D9D9]/80 md:text-base">
            {BOOTCAMPS_LANGUES_INTRO}
          </p>
          {BOOTCAMPS_LANGUES_GROUPS.map((group) => (
            <div key={group.title}>
              <h4
                className={`${heading} flex items-center gap-2 text-lg font-bold text-white md:text-xl`}
              >
                {group.emoji ? <span aria-hidden>{group.emoji}</span> : null}
                {group.title}
              </h4>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {group.formations.map((f) => (
                  <FormationCard
                    key={f.id}
                    formation={f}
                    heading={heading}
                    admissionLabel="Demande d’accès"
                    onProgramme={() =>
                      onOpenProgramme(f, `Langues — ${group.title}`)
                    }
                    onAdmission={() =>
                      onOpenAdmission(f, `Langues — ${group.title}`)
                    }
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : tab === "ecosystem" ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {ECOSYSTEM_FORMATIONS.map((f) => (
            <FormationCard
              key={f.id}
              formation={f}
              heading={heading}
              onProgramme={() => onOpenProgramme(f)}
              onAdmission={() => onOpenAdmission(f)}
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {(tab === "specialist"
            ? SPECIALIST_FORMATIONS
            : tab === "manager"
              ? MANAGER_FORMATIONS
              : VISIONPRENEUR_FORMATIONS
          ).map((f) => (
            <FormationCard
              key={f.id}
              formation={f}
              heading={heading}
              onProgramme={() => onOpenProgramme(f)}
              onAdmission={() => onOpenAdmission(f)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ProgrammeFormationModal({
  heading,
  titleId,
  level,
  formation,
  applicationGroup,
  onClose,
  onAdmission,
}: {
  heading: string;
  titleId: string;
  level: BootcampTabKey;
  formation: BootcampFormation;
  applicationGroup?: string;
  onClose: () => void;
  onAdmission: () => void;
}) {
  const d = getProgrammeDetails(level, formation);
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal
        aria-labelledby={titleId}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#1E1E22] p-6 shadow-2xl md:p-8"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF1F6D]">
              {applicationGroup
                ? `${BOOTCAMP_LEVEL_HEADERS[level].title} · ${applicationGroup}`
                : BOOTCAMP_LEVEL_HEADERS[level].title}
            </p>
            <h2
              id={titleId}
              className={`${heading} mt-2 text-xl font-extrabold text-white md:text-2xl`}
            >
              Programme de {formation.name}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Fermer"
            className="shrink-0 rounded-full border border-white/15 px-3 py-1.5 text-sm"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <span className="font-bold" style={{ color: ACCENT }}>
            {formation.priceLabel}
          </span>
          <span className="text-[#D9D9D9]/60">
            Volume horaire : <strong className="text-white">{formation.hoursLabel}</strong>
          </span>
        </div>

        <section className="mt-8 space-y-3">
          <h3 className={`${heading} text-sm font-bold uppercase tracking-wider text-white`}>
            Objectif général
          </h3>
          <p className="text-sm leading-relaxed text-[#D9D9D9]/82">
            {d.objectifGeneral}
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h3 className={`${heading} text-sm font-bold uppercase tracking-wider text-white`}>
            Objectifs spécifiques
          </h3>
          <ul className="space-y-2 text-sm leading-relaxed text-[#D9D9D9]/82">
            {d.objectifsSpecifiques.map((line) => (
              <li key={line} className="flex gap-2">
                <span style={{ color: ACCENT }}>•</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 space-y-3">
          <h3 className={`${heading} text-sm font-bold uppercase tracking-wider text-white`}>
            Prérequis
          </h3>
          <ul className="space-y-2 text-sm leading-relaxed text-[#D9D9D9]/82">
            {d.prerequis.map((line) => (
              <li key={line} className="flex gap-2">
                <span style={{ color: ACCENT }}>•</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-2">
          <section>
            <h3 className={`${heading} mb-3 text-sm font-bold text-white`}>
              Formats possibles
            </h3>
            <ul className="space-y-1.5 text-sm text-[#D9D9D9]/78">
              {d.formats.map((x) => (
                <li key={x}>• {x}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3 className={`${heading} mb-3 text-sm font-bold text-white`}>
              Créneaux horaires
            </h3>
            <ul className="space-y-1.5 text-sm text-[#D9D9D9]/78">
              {d.horaires.map((x) => (
                <li key={x}>• {x}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="flex-1 rounded-xl py-3 text-sm font-semibold text-white"
            style={{ backgroundColor: ACCENT }}
            onClick={onAdmission}
          >
            Demande d’admission
          </button>
          <button
            type="button"
            className="flex-1 rounded-xl border border-white/15 py-3 text-sm font-semibold text-[#D9D9D9]"
            onClick={onClose}
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}

function StaticProgrammeModal({
  heading,
  titleId,
  breadcrumb,
  formation,
  details: d,
  onClose,
  onAdmission,
}: {
  heading: string;
  titleId: string;
  breadcrumb: string;
  formation: IncubationOffer["formation"];
  details: ProgrammeModalDetails;
  onClose: () => void;
  onAdmission: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal
        aria-labelledby={titleId}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#1E1E22] p-6 shadow-2xl md:p-8"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF1F6D]">
              {breadcrumb}
            </p>
            <h2
              id={titleId}
              className={`${heading} mt-2 text-xl font-extrabold text-white md:text-2xl`}
            >
              Programme de {formation.name}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Fermer"
            className="shrink-0 rounded-full border border-white/15 px-3 py-1.5 text-sm"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <span className="font-bold" style={{ color: ACCENT }}>
            {formation.priceLabel}
          </span>
          <span className="text-[#D9D9D9]/60">
            Volume horaire :{" "}
            <strong className="text-white">{formation.hoursLabel}</strong>
          </span>
        </div>

        <section className="mt-8 space-y-3">
          <h3
            className={`${heading} text-sm font-bold uppercase tracking-wider text-white`}
          >
            Objectif général
          </h3>
          <p className="text-sm leading-relaxed text-[#D9D9D9]/82">
            {d.objectifGeneral}
          </p>
        </section>

        <section className="mt-8 space-y-3">
          <h3
            className={`${heading} text-sm font-bold uppercase tracking-wider text-white`}
          >
            Objectifs spécifiques
          </h3>
          <ul className="space-y-2 text-sm leading-relaxed text-[#D9D9D9]/82">
            {d.objectifsSpecifiques.map((line) => (
              <li key={line} className="flex gap-2">
                <span style={{ color: ACCENT }}>•</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 space-y-3">
          <h3
            className={`${heading} text-sm font-bold uppercase tracking-wider text-white`}
          >
            Prérequis
          </h3>
          <ul className="space-y-2 text-sm leading-relaxed text-[#D9D9D9]/82">
            {d.prerequis.map((line) => (
              <li key={line} className="flex gap-2">
                <span style={{ color: ACCENT }}>•</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-2">
          <section>
            <h3 className={`${heading} mb-3 text-sm font-bold text-white`}>
              Formats possibles
            </h3>
            <ul className="space-y-1.5 text-sm text-[#D9D9D9]/78">
              {d.formats.map((x) => (
                <li key={x}>• {x}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3 className={`${heading} mb-3 text-sm font-bold text-white`}>
              Créneaux horaires
            </h3>
            <ul className="space-y-1.5 text-sm text-[#D9D9D9]/78">
              {d.horaires.map((x) => (
                <li key={x}>• {x}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="flex-1 rounded-xl py-3 text-sm font-semibold text-white"
            style={{ backgroundColor: ACCENT }}
            onClick={onAdmission}
          >
            Demande d’admission
          </button>
          <button
            type="button"
            className="flex-1 rounded-xl border border-white/15 py-3 text-sm font-semibold text-[#D9D9D9]"
            onClick={onClose}
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}

export default function UltraJobsMarketingHome() {
  const heading = sora.className;
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("ecosystem");
  const [panelTab, setPanelTab] = useState<BootcampTabKey>("ecosystem");
  const lastBootcampTabRef = useRef<TabId>("ecosystem");

  const [programmeModal, setProgrammeModal] = useState<{
    level: BootcampTabKey;
    formation: BootcampFormation;
    applicationGroup?: string;
  } | null>(null);
  const [incubationProgramme, setIncubationProgramme] =
    useState<IncubationOffer | null>(null);
  const [admissionOpen, setAdmissionOpen] = useState<{
    family: ProgrammeFamily;
    bootcamp?: string;
    bootcampList: "all" | "langues";
  } | null>(null);
  const [eventCtx, setEventCtx] = useState<{
    month: string;
    pick: "a" | "b";
    line: string;
    meta: string;
  } | null>(null);

  const [contactTrack, setContactTrack] = useState<ProgrammeFamily>(
    "UltraBootcamps",
  );
  const [contactSent, setContactSent] = useState(false);

  const programmeModalTitleId = useId();
  const incubationProgrammeTitleId = useId();
  const admissionTitleId = useId();
  const eventTitleId = useId();

  const anyModalOpen =
    Boolean(programmeModal) ||
    Boolean(incubationProgramme) ||
    Boolean(admissionOpen) ||
    Boolean(eventCtx);

  useEffect(() => {
    const m = SCROLL_OFFSET + 40;
    const tick = (): void => {
      const agenda = document.getElementById("section-agenda");
      if (agenda && agenda.getBoundingClientRect().top <= m) {
        setActiveTab("events");
        return;
      }
      setActiveTab(lastBootcampTabRef.current);
    };
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick, { passive: true });
    return () => {
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        setProgrammeModal(null);
        setIncubationProgramme(null);
        setAdmissionOpen(null);
        setEventCtx(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = anyModalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [anyModalOpen]);

  const openAdmission = useCallback(
    (
      family: ProgrammeFamily,
      bootcamp?: string,
      bootcampList?: "all" | "langues",
    ) => {
      setProgrammeModal(null);
      setIncubationProgramme(null);
      const resolvedList: "all" | "langues" =
        bootcampList ??
        (bootcamp?.startsWith("Langues —") ? "langues" : "all");
      setAdmissionOpen({ family, bootcamp, bootcampList: resolvedList });
    },
    [],
  );

  const openFormationAdmission = useCallback(
    (level: BootcampTabKey, formation: BootcampFormation) => {
      const label = `${BOOTCAMP_LEVEL_HEADERS[level].title.split("—")[0]?.trim() ?? level} — ${formation.name}`;
      openAdmission("UltraBootcamps", label);
    },
    [openAdmission],
  );

  const handleTabClick = (t: (typeof TABS)[number]): void => {
    if (t.id === "events") {
      setActiveTab("events");
      scrollToId(t.scrollId);
      return;
    }
    lastBootcampTabRef.current = t.id;
    setActiveTab(t.id);
    setPanelTab(t.id as BootcampTabKey);
    scrollToId(t.scrollId);
  };

  return (
    <main className="min-h-screen" style={{ backgroundColor: BG, color: TEXT }}>
      <header
        className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#1E1E22]/70 backdrop-blur-xl"
        style={{ height: NAV_H }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 md:px-8">
          <button
            type="button"
            onClick={() => scrollToId("hero")}
            className="flex items-center text-left"
            aria-label="UltraJobs — accueil"
          >
            <Logo variant="small" />
          </button>
          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="Navigation principale"
          >
            {[
              ["Accueil", "hero"],
              ["Bootcamps", "section-bootcamp-tab-panel"],
              ["Hub", "section-hub"],
              ["Travel", "section-travel"],
              ["Agenda", "section-agenda"],
              ["Contact", "section-contact"],
            ].map(([label, sid]) => (
              <button
                key={sid}
                type="button"
                onClick={() => scrollToId(sid)}
                className="text-sm text-[#D9D9D9]/80 transition hover:text-white"
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="hidden md:block">
            <button
              type="button"
              onClick={() =>
                openAdmission(
                  "UltraBootcamps",
                  undefined,
                  lastBootcampTabRef.current === "langues"
                    ? "langues"
                    : "all",
                )
              }
              className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: ACCENT }}
            >
              Admission
            </button>
          </div>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1.5" aria-hidden>
              <span
                className={`block h-0.5 w-5 bg-white transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 bg-white transition ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 bg-white transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
        {menuOpen ? (
          <div
            id="mobile-nav"
            className="absolute inset-x-0 top-[66px] border-b border-white/10 bg-[#1E1E22]/95 px-4 py-4 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {[
                ["Accueil", "hero"],
                ["Bootcamps", "section-bootcamp-tab-panel"],
                ["Hub", "section-hub"],
                ["Travel", "section-travel"],
                ["Agenda", "section-agenda"],
                ["Contact", "section-contact"],
              ].map(([label, sid]) => (
                <button
                  key={sid}
                  type="button"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm"
                  onClick={() => {
                    scrollToId(sid);
                    setMenuOpen(false);
                  }}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                className="rounded-xl px-4 py-3 text-sm font-semibold text-white"
                style={{ backgroundColor: ACCENT }}
                onClick={() => {
                  openAdmission(
                    "UltraBootcamps",
                    undefined,
                    lastBootcampTabRef.current === "langues"
                      ? "langues"
                      : "all",
                  );
                  setMenuOpen(false);
                }}
              >
                Admission
              </button>
            </div>
          </div>
        ) : null}
      </header>

      <Reveal id="hero" isSection className="px-4 pb-20 pt-28 md:px-8 md:pt-32">
        <div className="mx-auto max-w-7xl">
          <div
            className="mb-10 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] md:text-sm"
            style={{
              borderColor: `${ACCENT}44`,
              backgroundColor: `${ACCENT}12`,
              color: ACCENT,
            }}
          >
            <span
              className="size-2 animate-pulse rounded-full"
              style={{ backgroundColor: ACCENT }}
            />
            Plateforme internationale premium
          </div>
          <div className="mb-10 md:mb-12">
            <Logo variant="large" priority />
          </div>
          <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1
                className={`${heading} text-4xl font-extrabold leading-[1.08] text-white md:text-6xl md:leading-[1.05]`}
              >
                Accélérez votre carrière sur les marchés internationaux.
              </h1>
              <p className="mt-8 max-w-2xl text-base font-light leading-relaxed text-[#D9D9D9]/88 md:text-xl md:leading-8">
                Accélérez votre carrière. UltraJobs combine bootcamps, Hub
                business, TravelBootcamps et un agenda d’événements premium —
                pour les talents exigeants qui veulent monter en gamme sans
                attendre.
              </p>
              <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-[#D9D9D9]/80 md:text-lg md:leading-8">
                Maîtrisez les outils les plus demandés à l’international. Avec
                UltraJobs, profitez de bootcamps axés business et monétisation :
                une immersion réelle avec 80&nbsp;% de pratique pour une
                opérationnalité immédiate.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => openAdmission("UltraBootcamps")}
                  className="rounded-2xl px-8 py-4 text-center text-base font-semibold text-white shadow-lg shadow-black/25 transition hover:opacity-95"
                  style={{ backgroundColor: ACCENT }}
                >
                  Demande d’admission
                </button>
                <button
                  type="button"
                  onClick={() => scrollToId("section-bootcamp-tab-panel")}
                  className="rounded-2xl border border-white/15 bg-white/[0.04] px-8 py-4 text-center text-base font-semibold text-white backdrop-blur-sm transition hover:border-white/25"
                >
                  Parcourir les niveaux
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
              {[
                { v: "11", l: "Mois d’agenda / an" },
                { v: "5+", l: "Niveaux bootcamp" },
                { v: "72h", l: "Réponse admission" },
                { v: "FCFA", l: "Paiements locaux" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-transparent p-5 backdrop-blur-md"
                >
                  <p
                    className={`${heading} text-3xl font-extrabold text-white md:text-4xl`}
                  >
                    {s.v}
                  </p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-[#D9D9D9]/50">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <div
        className="sticky z-40 border-y border-white/10 bg-[#1E1E22]/85 backdrop-blur-xl"
        style={{ top: NAV_H }}
      >
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 md:gap-3 md:px-8 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          {TABS.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleTabClick(t)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[11px] font-bold tracking-wider transition md:px-5 md:text-xs ${
                  active
                    ? "border-transparent text-white shadow-lg"
                    : "border-white/10 bg-white/[0.04] text-[#D9D9D9]/75 hover:border-white/20 hover:text-white"
                }`}
                style={
                  active
                    ? {
                        backgroundColor: ACCENT,
                        boxShadow: `0 10px 40px ${ACCENT}40`,
                      }
                    : undefined
                }
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <Reveal
        id="section-bootcamp-tab-panel"
        isSection
        className="border-b border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent px-4 py-14 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[1.75rem] border border-white/10 bg-[#1E1E22]/80 p-6 shadow-2xl backdrop-blur-xl md:p-10 lg:p-12">
            <BootcampTabPanel
              tab={panelTab}
              heading={heading}
              onOpenProgramme={(f, groupTitle) =>
                setProgrammeModal({
                  level: panelTab,
                  formation: f,
                  applicationGroup: groupTitle,
                })
              }
              onOpenAdmission={(f, groupTitle) => {
                if (panelTab === "applications" && groupTitle) {
                  openAdmission(
                    "UltraBootcamps",
                    `Applications — ${groupTitle} — ${f.name}`,
                  );
                  return;
                }
                if (
                  panelTab === "langues" &&
                  groupTitle?.startsWith("Langues —")
                ) {
                  openAdmission(
                    "UltraBootcamps",
                    `${groupTitle} — ${f.name}`,
                  );
                  return;
                }
                openFormationAdmission(panelTab, f);
              }}
            />
          </div>
        </div>
      </Reveal>

      <Reveal
        id="section-incubation"
        isSection
        className="px-4 py-20 md:px-8 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p
            className="mb-4 text-xs font-bold uppercase tracking-[0.28em]"
            style={{ color: ACCENT }}
          >
            Espace Incubation
          </p>
          <h2
            className={`${heading} max-w-4xl text-3xl font-extrabold leading-tight text-white md:text-5xl md:leading-tight`}
          >
            Entrepreneuriat, recherche, concours & hackathons
          </h2>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#D9D9D9]/72 md:text-base md:leading-relaxed">
            Parcours accompagnés : chaque carte ouvre une fiche « Programme de
            … » (objectifs, prérequis, formats et horaires) ou une demande
            d’admission dédiée.
          </p>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {INCUBATION_OFFERS.map((offer) => (
              <article
                key={offer.id}
                className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-lg backdrop-blur-md transition hover:border-white/18"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide"
                    style={{ backgroundColor: `${ACCENT}20`, color: ACCENT }}
                  >
                    {offer.levelLabel}
                  </span>
                  <span className="text-xs text-[#D9D9D9]/45">
                    {offer.durationLabel}
                  </span>
                </div>
                <h3 className={`${heading} text-xl font-bold text-white md:text-2xl`}>
                  {offer.formation.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#D9D9D9]/78">
                  {offer.short}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#D9D9D9]/65">
                  {offer.detail}
                </p>
                <p
                  className={`${heading} mt-5 text-xl font-bold`}
                  style={{ color: ACCENT }}
                >
                  {offer.formation.priceLabel}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#D9D9D9]/50">
                  Volume horaire : {offer.formation.hoursLabel}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {offer.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-[#D9D9D9]/65"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setIncubationProgramme(offer)}
                    className="w-full rounded-xl py-3 text-sm font-semibold text-white"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Programme
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openAdmission(
                        "UltraBootcamps",
                        offer.formation.name,
                      )
                    }
                    className="w-full rounded-xl border border-white/15 py-3 text-sm font-semibold text-[#D9D9D9] transition hover:bg-white/5"
                  >
                    Demande d’admission
                  </button>
                </div>
              </article>
            ))}
            <article
              id="program-ultra-labs"
              className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-lg backdrop-blur-md transition hover:border-white/18"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <span
                  className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide"
                  style={{ backgroundColor: `${ACCENT}20`, color: ACCENT }}
                >
                  {ULTRA_LABS_OFFER.levelLabel}
                </span>
                <span className="text-xs text-[#D9D9D9]/45">
                  {ULTRA_LABS_OFFER.durationLabel}
                </span>
              </div>
              <h3 className={`${heading} text-2xl font-bold text-white`}>
                {ULTRA_LABS_OFFER.formation.name}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#D9D9D9]/78">
                {ULTRA_LABS_OFFER.short}
              </p>
              <p className="mt-2 text-sm text-[#D9D9D9]/65">
                {ULTRA_LABS_OFFER.detail}
              </p>
              <p
                className={`${heading} mt-5 text-xl font-bold`}
                style={{ color: ACCENT }}
              >
                {ULTRA_LABS_OFFER.formation.priceLabel}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#D9D9D9]/50">
                {ULTRA_LABS_OFFER.formation.hoursLabel}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {ULTRA_LABS_OFFER.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-[#D9D9D9]/65"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setIncubationProgramme(ULTRA_LABS_OFFER)}
                  className="w-full rounded-xl py-3 text-sm font-semibold text-white"
                  style={{ backgroundColor: ACCENT }}
                >
                  Voir le programme
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openAdmission(
                      "UltraBootcamps",
                      ULTRA_LABS_OFFER.formation.name,
                    )
                  }
                  className="w-full rounded-xl border border-white/15 py-3 text-sm font-semibold text-[#D9D9D9] transition hover:bg-white/5"
                >
                  Demande d’admission
                </button>
              </div>
            </article>
          </div>
        </div>
      </Reveal>

      <Reveal id="section-hub" isSection className="px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p
            className="mb-4 text-xs font-bold uppercase tracking-[0.28em]"
            style={{ color: ACCENT }}
          >
            UltraJobs Hub
          </p>
          <h2
            className={`${heading} text-3xl font-extrabold leading-tight text-white md:text-5xl md:leading-tight`}
          >
            Trois offres pour scaler avec le réseau UltraJobs.
          </h2>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {HUB_OFFERS.map((h) => (
              <article
                key={h.id}
                className={`relative flex flex-col rounded-3xl border p-8 backdrop-blur-md ${
                  h.popular
                    ? "border-[#FF1F6D]/40 bg-[#FF1F6D]/[0.06]"
                    : "border-white/10 bg-white/[0.04]"
                }`}
              >
                {h.popular ? (
                  <span
                    className="absolute right-5 top-5 rounded-full px-3 py-1 text-[10px] font-bold uppercase text-white"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Populaire
                  </span>
                ) : null}
                <h3 className={`${heading} text-2xl font-bold text-white`}>
                  {h.title}
                </h3>
                <p className={`${heading} mt-4 text-lg font-bold`}>{h.monthly}</p>
                <p className="text-sm text-[#D9D9D9]/58">{h.yearly}</p>
                <ul className="mt-8 flex-1 space-y-2 text-sm text-[#D9D9D9]/80">
                  {h.benefits.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openAdmission("UltraJobs Hub", h.title)}
                  className="mt-8 w-full rounded-xl py-3 text-sm font-semibold text-white"
                  style={{ backgroundColor: ACCENT }}
                >
                  Demande d’admission Hub
                </button>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal
        id="section-travel"
        isSection
        className="px-4 py-20 md:px-8 md:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p
              className="mb-4 text-xs font-bold uppercase tracking-[0.28em]"
              style={{ color: ACCENT }}
            >
              TravelBootcamps
            </p>
            <h2
              className={`${heading} text-3xl font-extrabold leading-tight text-white md:text-5xl md:leading-tight`}
            >
              Mobilité internationale, standards premium.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#D9D9D9]/82 md:text-lg md:leading-relaxed">
              Formations immersives dans des hubs mondiaux : contenu UltraJobs,
              networking stratégique et inspiration terrain.
            </p>
            <ul className="mt-10 space-y-4">
              {[
                {
                  Icon: IconGlobe,
                  t: "Capitales stratégiques",
                  d: "Métropoles sélectionnées pour la densité business.",
                },
                {
                  Icon: IconPlane,
                  t: "Parcours fluide",
                  d: "Logistique et cohortes limitées pour une expérience nette.",
                },
                {
                  Icon: IconSpark,
                  t: "Réseau d’élite",
                  d: "Décideurs, alumni et partenaires internationaux.",
                },
              ].map(({ Icon, t, d }) => (
                <li
                  key={t}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/10"
                    style={{ color: ACCENT }}
                  >
                    <Icon className="size-6" />
                  </span>
                  <div>
                    <p className={`${heading} font-bold text-white`}>{t}</p>
                    <p className="mt-1 text-sm text-[#D9D9D9]/70">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => openAdmission("TravelBootcamps")}
              className="mt-10 rounded-xl px-8 py-4 text-sm font-semibold text-white"
              style={{ backgroundColor: ACCENT }}
            >
              Demande d’admission Travel
            </button>
          </div>
          <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.08] to-transparent p-10 backdrop-blur-xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D9D9D9]/45">
              Destinations types
            </p>
            <p
              className={`${heading} mt-4 text-3xl font-extrabold text-white`}
            >
              Lisbonne · Dubaï · Montréal
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#D9D9D9]/75">
              Calendrier communiqué aux candidats retenus et membres Hub.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal id="section-agenda" isSection className="px-4 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p
            className="mb-4 text-xs font-bold uppercase tracking-[0.28em]"
            style={{ color: ACCENT }}
          >
            Agenda annuel
          </p>
          <h2
            className={`${heading} text-3xl font-extrabold leading-tight text-white md:text-5xl md:leading-tight`}
          >
            UltraJobs — gratuit & payant
          </h2>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#D9D9D9]/75 md:text-base md:leading-relaxed">
            Chaque mois, deux temps forts entre le 10 et le 20, avec une
            récurrence hebdomadaire sur les mercredis. Horaires indicatifs :{" "}
            <strong className="text-white">18h – 20h</strong> (sous réserve de
            confirmation IPMD).
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ANNUAL_AGENDA.map((m) => (
              <article
                key={m.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-4 backdrop-blur-md"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h3 className={`${heading} text-lg font-bold text-white`}>
                    {m.month}
                  </h3>
                  <span
                    className="shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
                    style={{ backgroundColor: `${ACCENT}cc` }}
                  >
                    {m.periodLabel}
                  </span>
                </div>
                <p className="text-xs font-medium leading-snug text-[#D9D9D9]/88">
                  {m.lineA}
                </p>
                <p className="mt-2 text-xs font-medium leading-snug text-[#D9D9D9]/88">
                  {m.lineB}
                </p>
                <p className="mt-3 text-[11px] leading-relaxed text-[#D9D9D9]/55">
                  <span className="font-semibold text-[#D9D9D9]/70">
                    Fréquence :
                  </span>{" "}
                  {m.frequency}
                </p>
                <p className="text-[11px] text-[#FF1F6D]">{m.timeLabel}</p>
                <button
                  type="button"
                  onClick={() =>
                    setEventCtx({
                      month: m.month,
                      pick: "a",
                      line: m.lineA,
                      meta: `Mercredis ${m.periodLabel} · ${m.timeLabel}`,
                    })
                  }
                  className="mt-4 w-full rounded-lg py-2.5 text-xs font-bold uppercase tracking-wide text-white"
                  style={{ backgroundColor: ACCENT }}
                >
                  Demande de participation
                </button>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal
        id="section-contact"
        isSection
        className="px-4 py-20 md:px-8 md:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p
              className="mb-4 text-xs font-bold uppercase tracking-[0.28em]"
              style={{ color: ACCENT }}
            >
              Contact & réservation
            </p>
            <h2
              className={`${heading} text-3xl font-extrabold leading-tight text-white md:text-5xl md:leading-tight`}
            >
              Parlez-nous de votre projet.
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-[#D9D9D9]/78 md:text-base">
              L’équipe IPMD traite les demandes sous 72h ouvrables. Vous pouvez
              aussi joindre directement les lignes ci-dessous.
            </p>
            <ul className="mt-10 space-y-3 text-sm">
              <li>
                <a
                  href="tel:+2250566950808"
                  className="font-medium text-white hover:text-[#FF1F6D]"
                >
                  (+225) 05 66 95 08 08
                </a>
              </li>
              <li>
                <a
                  href="tel:+2250708190791"
                  className="font-medium text-white hover:text-[#FF1F6D]"
                >
                  (+225) 07 08 19 07 91
                </a>
              </li>
              <li>
                <a href="mailto:admission@ultrajobs.pro" className="hover:text-[#FF1F6D]">
                  admission@ultrajobs.pro
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md md:p-8">
            <p className={`${heading} mb-6 text-sm font-bold text-white`}>
              Formulaire principal — réservation
            </p>
            {contactSent ? (
              <p className="text-sm text-[#D9D9D9]/80">
                Merci. Connectez ce formulaire à votre API (Xano) pour
                enregistrer les données. Aucun envoi réel depuis ce prototype.
              </p>
            ) : (
              <form
                className="grid gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                }}
              >
                <div>
                  <span className={lbl}>Parcours visé</span>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        "UltraBootcamps",
                        "UltraJobs Hub",
                        "TravelBootcamps",
                      ] as ProgrammeFamily[]
                    ).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setContactTrack(f)}
                        className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide ${
                          contactTrack === f
                            ? "text-white"
                            : "border border-white/10 text-[#D9D9D9]/75"
                        }`}
                        style={
                          contactTrack === f
                            ? { backgroundColor: ACCENT }
                            : undefined
                        }
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className={lbl} htmlFor="c-civ">
                    Civilité *
                  </label>
                  <select id="c-civ" className={sel} required>
                    <option value="">Sélectionner</option>
                    <option value="M">M.</option>
                    <option value="Mme">Mme</option>
                  </select>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={lbl} htmlFor="c-nom">
                      Nom *
                    </label>
                    <input id="c-nom" className={inp} required />
                  </div>
                  <div>
                    <label className={lbl} htmlFor="c-pre">
                      Prénoms *
                    </label>
                    <input id="c-pre" className={inp} required />
                  </div>
                </div>
                <div>
                  <label className={lbl} htmlFor="c-mail">
                    Email *
                  </label>
                  <input id="c-mail" type="email" className={inp} required />
                </div>
                <div>
                  <label className={lbl} htmlFor="c-pays">
                    Pays de résidence *
                  </label>
                  <select
                    id="c-pays"
                    className={sel}
                    required
                    defaultValue="CI"
                  >
                    {COUNTRIES_RESIDENCE.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <PhoneDialFields
                    label="Téléphone *"
                    dialName="cDialTel"
                    numberName="cLocalTel"
                    dialId="c-dial-tel"
                    numberId="c-num-tel"
                  />
                  <PhoneDialFields
                    label="WhatsApp *"
                    dialName="cDialWa"
                    numberName="cLocalWa"
                    dialId="c-dial-wa"
                    numberId="c-num-wa"
                  />
                </div>
                {contactTrack !== "TravelBootcamps" ? (
                  <>
                    <div>
                      <label className={lbl} htmlFor="c-fmt">
                        Format souhaité *
                      </label>
                      <select id="c-fmt" className={sel} required>
                        <option value="">Sélectionner</option>
                        <option>En ligne (live)</option>
                        <option>Présentiel premium</option>
                        <option>Hybride</option>
                        <option>VIP</option>
                        <option>Équipe</option>
                      </select>
                    </div>
                    <div>
                      <label className={lbl} htmlFor="c-hor">
                        Horaire souhaité *
                      </label>
                      <select id="c-hor" className={sel} required>
                        <option value="">Sélectionner</option>
                        <option>Matin : 09h – 12h</option>
                        <option>Après-midi : 13h – 15h</option>
                        <option>Journée : 09h – 15h</option>
                        <option>Soir : 18h – 21h</option>
                      </select>
                    </div>
                  </>
                ) : null}
                <div>
                  <label className={lbl} htmlFor="c-prog">
                    Programme choisi *
                  </label>
                  <input id="c-prog" className={inp} required placeholder="Ex. Specialist, Hub Manager…" />
                </div>
                <CguAcceptance accent={ACCENT} name="acceptCguContact" />
                <button
                  type="submit"
                  className="rounded-xl py-3.5 text-sm font-semibold text-white"
                  style={{ backgroundColor: ACCENT }}
                >
                  Envoyer la demande
                </button>
              </form>
            )}
          </div>
        </div>
      </Reveal>

      <footer className="border-t border-white/10 bg-black/20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 md:px-8 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-3 text-sm leading-relaxed text-[#D9D9D9]/60">
              Bootcamps, Hub, travel & agenda annuel — parcours premium IPMD.
            </p>
          </div>
          <div>
            <p className={`${heading} mb-3 text-xs font-bold uppercase tracking-wider text-white`}>
              Parcours
            </p>
            <ul className="space-y-2 text-sm text-[#D9D9D9]/60">
              <li>
                <button
                  type="button"
                  className="text-left hover:text-white"
                  onClick={() => scrollToId("section-incubation")}
                >
                  Espace Incubation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="text-left hover:text-white"
                  onClick={() => scrollToId("section-hub")}
                >
                  UltraJobs Hub
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="text-left hover:text-white"
                  onClick={() => scrollToId("section-travel")}
                >
                  TravelBootcamps
                </button>
              </li>
            </ul>
          </div>
          <div>
            <p className={`${heading} mb-3 text-xs font-bold uppercase tracking-wider text-white`}>
              Ressources
            </p>
            <ul className="space-y-2 text-sm text-[#D9D9D9]/60">
              <li>
                <button
                  type="button"
                  className="text-left hover:text-white"
                  onClick={() => scrollToId("section-agenda")}
                >
                  Agenda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="text-left hover:text-white"
                  onClick={() => scrollToId("section-contact")}
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div className="text-sm text-[#D9D9D9]/55">
            <p className={`${heading} font-bold text-white`}>IPMD</p>
            <p className="mt-3">© IPMD</p>
            <p className="mt-1 text-xs">Abidjan, Côte d’Ivoire</p>
          </div>
        </div>
      </footer>

      {programmeModal ? (
        <ProgrammeFormationModal
          heading={heading}
          titleId={programmeModalTitleId}
          level={programmeModal.level}
          formation={programmeModal.formation}
          applicationGroup={programmeModal.applicationGroup}
          onClose={() => setProgrammeModal(null)}
          onAdmission={() => {
            const { level, formation, applicationGroup } = programmeModal;
            if (level === "applications" && applicationGroup) {
              openAdmission(
                "UltraBootcamps",
                `Applications — ${applicationGroup} — ${formation.name}`,
              );
            } else if (
              (level === "ecosystem" || level === "langues") &&
              applicationGroup?.startsWith("Langues —")
            ) {
              openAdmission(
                "UltraBootcamps",
                `${applicationGroup} — ${formation.name}`,
              );
            } else {
              openFormationAdmission(level, formation);
            }
            setProgrammeModal(null);
          }}
        />
      ) : null}

      {incubationProgramme ? (
        <StaticProgrammeModal
          heading={heading}
          titleId={incubationProgrammeTitleId}
          breadcrumb="Espace Incubation"
          formation={incubationProgramme.formation}
          details={incubationProgramme.programmeDetails}
          onClose={() => setIncubationProgramme(null)}
          onAdmission={() => {
            openAdmission(
              "UltraBootcamps",
              incubationProgramme.formation.name,
            );
          }}
        />
      ) : null}

      {admissionOpen ? (
        <AdmissionModal
          heading={heading}
          titleId={admissionTitleId}
          initialFamily={admissionOpen.family}
          initialBootcamp={admissionOpen.bootcamp}
          bootcampList={admissionOpen.bootcampList}
          onClose={() => setAdmissionOpen(null)}
        />
      ) : null}

      {eventCtx ? (
        <EventParticipationModal
          heading={heading}
          titleId={eventTitleId}
          ctx={eventCtx}
          onClose={() => setEventCtx(null)}
          onChangePick={(pick, line) => setEventCtx((c) => (c ? { ...c, pick, line } : c))}
        />
      ) : null}
    </main>
  );
}

function AdmissionModal({
  heading,
  titleId,
  initialFamily,
  initialBootcamp,
  bootcampList,
  onClose,
}: {
  heading: string;
  titleId: string;
  initialFamily: ProgrammeFamily;
  initialBootcamp?: string;
  bootcampList: "all" | "langues";
  onClose: () => void;
}) {
  const [sent, setSent] = useState(false);
  const [family, setFamily] = useState<ProgrammeFamily>(initialFamily);
  const showFormatHoraire = family !== "TravelBootcamps";

  useEffect(() => {
    setFamily(initialFamily);
    setSent(false);
  }, [initialFamily]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal
        aria-labelledby={titleId}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-[#1E1E22] p-6 md:max-w-xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className={`${heading} text-xl font-bold text-white`}>
            Formulaire d’admission
          </h2>
          <button
            type="button"
            aria-label="Fermer"
            className="rounded-full border border-white/15 px-3 py-1 text-sm"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <p className="mt-2 text-sm text-[#D9D9D9]/65">
          UltraBootcamps · UltraJobs Hub · TravelBootcamps
        </p>
        {sent ? (
          <p className="mt-6 text-sm text-[#D9D9D9]/80">
            Demande prête à être enregistrée — branchez l’API backend.
          </p>
        ) : (
          <form
            className="mt-6 grid max-h-[70vh] gap-4 overflow-y-auto pr-1"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div>
              <label className={lbl} htmlFor="a-family">
                Programme souhaité *
              </label>
              <select
                id="a-family"
                name="programme"
                className={sel}
                required
                value={family}
                onChange={(e) =>
                  setFamily(e.target.value as ProgrammeFamily)
                }
              >
                <option value="UltraBootcamps">UltraBootcamps</option>
                <option value="UltraJobs Hub">UltraJobs Hub</option>
                <option value="TravelBootcamps">TravelBootcamps</option>
              </select>
            </div>
            <div>
              <label className={lbl} htmlFor="a-civ">
                Civilité *
              </label>
              <select id="a-civ" className={sel} required>
                <option value="">Sélectionner</option>
                <option>M.</option>
                <option>Mme</option>
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={lbl} htmlFor="a-nom">
                  Nom *
                </label>
                <input id="a-nom" className={inp} required />
              </div>
              <div>
                <label className={lbl} htmlFor="a-pre">
                  Prénoms *
                </label>
                <input id="a-pre" className={inp} required />
              </div>
            </div>
            <div>
              <span className={lbl}>Date de naissance *</span>
              <div className="grid grid-cols-3 gap-2">
                <select className={sel} required aria-label="Jour">
                  <option value="">Jour</option>
                  {DAYS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <select className={sel} required aria-label="Mois">
                  <option value="">Mois</option>
                  {MONTHS_BIRTH.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <select className={sel} required aria-label="Année">
                  <option value="">Année</option>
                  {YEARS_BIRTH.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className={lbl} htmlFor="a-fn">
                Fonction *
              </label>
              <select id="a-fn" className={sel} required>
                <option value="">Sélectionner</option>
                <option>Dirigeant / CEO</option>
                <option>Manager</option>
                <option>Consultant</option>
                <option>Freelance</option>
                <option>Étudiant</option>
                <option>Autre</option>
              </select>
            </div>
            <div>
              <label className={lbl} htmlFor="a-mail">
                Email *
              </label>
              <input id="a-mail" type="email" className={inp} required />
            </div>
            <div>
              <label className={lbl} htmlFor="a-pays">
                Pays de résidence *
              </label>
              <select
                id="a-pays"
                name="country"
                className={sel}
                required
                defaultValue="CI"
              >
                {COUNTRIES_RESIDENCE.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <PhoneDialFields
                label="Mobile *"
                dialName="phoneDialMobile"
                numberName="phoneLocalMobile"
                dialId="a-dial-mob"
                numberId="a-num-mob"
              />
              <PhoneDialFields
                label="WhatsApp *"
                dialName="phoneDialWa"
                numberName="phoneLocalWa"
                dialId="a-dial-wa"
                numberId="a-num-wa"
              />
            </div>
            <div>
              <label className={lbl} htmlFor="a-bc">
                Bootcamp *
              </label>
              <select
                id="a-bc"
                name="bootcamp"
                className={sel}
                required
                defaultValue={initialBootcamp ?? ""}
              >
                <option value="">Sélectionner</option>
                {(bootcampList === "langues"
                  ? getAdmissionLanguesBootcampLabels()
                  : getAdmissionBootcampLabels()
                ).map((label) => (
                  <option key={label} value={label}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={lbl} htmlFor="a-program-lang">
                Langue du programme *
              </label>
              <select
                id="a-program-lang"
                name="programLanguage"
                className={sel}
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Sélectionner
                </option>
                {PROGRAM_LANGUAGE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            {showFormatHoraire ? (
              <>
                <div>
                  <label className={lbl} htmlFor="a-format">
                    Format *
                  </label>
                  <select id="a-format" className={sel} required>
                    <option value="">Sélectionner</option>
                    <option>En ligne (live)</option>
                    <option>Présentiel premium</option>
                    <option>Hybride</option>
                    <option>VIP</option>
                    <option>Équipe</option>
                  </select>
                </div>
                <div>
                  <label className={lbl} htmlFor="a-hor">
                    Horaire souhaité *
                  </label>
                  <select id="a-hor" className={sel} required>
                    <option value="">Sélectionner</option>
                    <option>Matin : 09h – 12h</option>
                    <option>Après-midi : 13h – 15h</option>
                    <option>Journée : 09h – 15h</option>
                    <option>Soir : 18h – 21h</option>
                  </select>
                </div>
              </>
            ) : null}
            <CguAcceptance accent={ACCENT} name="acceptCguAdmission" />
            <button
              type="submit"
              className="rounded-xl py-3 text-sm font-semibold text-white"
              style={{ backgroundColor: ACCENT }}
            >
              Envoyer
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function EventParticipationModal({
  heading,
  titleId,
  ctx,
  onClose,
  onChangePick,
}: {
  heading: string;
  titleId: string;
  ctx: { month: string; pick: "a" | "b"; line: string; meta: string };
  onClose: () => void;
  onChangePick: (pick: "a" | "b", line: string) => void;
}) {
  const monthData = ANNUAL_AGENDA.find((x) => x.month === ctx.month);
  const [sent, setSent] = useState(false);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal
        aria-labelledby={titleId}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-[#1E1E22] p-6 md:max-w-xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className={`${heading} text-lg font-bold text-white`}>
              Inscription événement
            </h2>
            <p className="mt-1 text-sm font-medium text-[#FF1F6D]">
              {ctx.month} — {ctx.line}
            </p>
            <p className="mt-1 text-xs text-[#D9D9D9]/60">{ctx.meta}</p>
          </div>
          <button
            type="button"
            aria-label="Fermer"
            className="rounded-full border border-white/15 px-3 py-1 text-sm"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        {monthData ? (
          <div className="mt-4">
            <span className={lbl}>Je participe à *</span>
            <div className="mt-2 flex flex-col gap-2">
              <label className="flex cursor-pointer gap-2 rounded-lg border border-white/10 p-3 text-sm">
                <input
                  type="radio"
                  name="evpick"
                  checked={ctx.pick === "a"}
                  onChange={() => onChangePick("a", monthData.lineA)}
                />
                {monthData.lineA}
              </label>
              <label className="flex cursor-pointer gap-2 rounded-lg border border-white/10 p-3 text-sm">
                <input
                  type="radio"
                  name="evpick"
                  checked={ctx.pick === "b"}
                  onChange={() => onChangePick("b", monthData.lineB)}
                />
                {monthData.lineB}
              </label>
            </div>
          </div>
        ) : null}
        {sent ? (
          <p className="mt-6 text-sm text-[#D9D9D9]/80">
            Demande enregistrée côté interface — connecter Xano / email.
          </p>
        ) : (
          <form
            className="mt-6 grid max-h-[58vh] gap-4 overflow-y-auto pr-1"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div>
              <label className={lbl} htmlFor="e-civ">
                Civilité *
              </label>
              <select id="e-civ" className={sel} required>
                <option value="">Sélectionner</option>
                <option>M.</option>
                <option>Mme</option>
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={lbl} htmlFor="e-nom">
                  Nom *
                </label>
                <input id="e-nom" className={inp} required />
              </div>
              <div>
                <label className={lbl} htmlFor="e-pre">
                  Prénoms *
                </label>
                <input id="e-pre" className={inp} required />
              </div>
            </div>
            <div>
              <span className={lbl}>Date de naissance *</span>
              <div className="grid grid-cols-3 gap-2">
                <select className={sel} required aria-label="Jour">
                  <option value="">Jour</option>
                  {DAYS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <select className={sel} required aria-label="Mois">
                  <option value="">Mois</option>
                  {MONTHS_BIRTH.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <select className={sel} required aria-label="Année">
                  <option value="">Année</option>
                  {YEARS_BIRTH.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className={lbl} htmlFor="e-pays">
                Pays de résidence *
              </label>
              <select id="e-pays" className={sel} required defaultValue="CI">
                {COUNTRIES_RESIDENCE.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={lbl} htmlFor="e-fn">
                Fonction *
              </label>
              <select id="e-fn" className={sel} required>
                <option value="">Sélectionner</option>
                <option>Dirigeant</option>
                <option>Manager</option>
                <option>Consultant</option>
                <option>Freelance</option>
                <option>Autre</option>
              </select>
            </div>
            <div>
              <label className={lbl} htmlFor="e-mail">
                Email *
              </label>
              <input id="e-mail" type="email" className={inp} required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <PhoneDialFields
                label="Téléphone *"
                dialName="eDialTel"
                numberName="eLocalTel"
                dialId="e-dial-tel"
                numberId="e-num-tel"
              />
              <PhoneDialFields
                label="WhatsApp (facultatif)"
                dialName="eDialWa"
                numberName="eLocalWa"
                dialId="e-dial-wa"
                numberId="e-num-wa"
                required={false}
              />
            </div>
            <div>
              <label className={lbl} htmlFor="e-li">
                LinkedIn (facultatif)
              </label>
              <input
                id="e-li"
                className={inp}
                placeholder="https://linkedin.com/in/…"
              />
            </div>
            <div>
              <label className={lbl} htmlFor="e-ultra">
                Niveau UltraBoost actuel
              </label>
              <select id="e-ultra" className={sel}>
                <option value="">Sélectionner</option>
                <option>Découverte</option>
                <option>Membre actif</option>
                <option>Alumni</option>
                <option>Pas encore membre</option>
              </select>
            </div>
            <div>
              <label className={lbl} htmlFor="e-boot">
                Bootcamp / statut *
              </label>
              <select id="e-boot" className={sel} required>
                <option value="">Sélectionner</option>
                <option>Inscrit à un bootcamp UltraJobs</option>
                <option>Inscrit à un événement</option>
                <option>Je suis nouveau</option>
              </select>
            </div>
            <div>
              <label className={lbl} htmlFor="e-lang">
                Langue parlée *
              </label>
              <select
                id="e-lang"
                name="eventLanguage"
                className={sel}
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Sélectionner
                </option>
                {PROGRAM_LANGUAGE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <CguAcceptance accent={ACCENT} name="acceptCguEvent" />
            <button
              type="submit"
              className="rounded-xl py-3 text-sm font-semibold text-white"
              style={{ backgroundColor: ACCENT }}
            >
              Envoyer la demande
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
