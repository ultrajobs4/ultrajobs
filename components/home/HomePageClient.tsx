"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { HubCard } from "@/components/cards/HubCard";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { ContactAdmissionForm } from "@/components/forms/ContactAdmissionForm";
import { ProgramModal } from "@/components/modals/ProgramModal";
import { RevealSection } from "@/components/home/RevealSection";
import {
  BOOTCAMP_PROGRAMS,
  HUB_PLANS,
  type BootcampProgram,
} from "@/lib/content/home-catalog";
import { sora } from "@/lib/fonts";

const NAV_LINKS = [
  { label: "Accueil", href: "#hero" },
  { label: "Bootcamps", href: "#bootcamps" },
  { label: "Hub", href: "#hub" },
  { label: "Travel", href: "#travel" },
  { label: "Agenda", href: "#agenda" },
  { label: "Contact", href: "#contact" },
] as const;

const TABS = [
  { id: "ecosystem", label: "ECOSYSTEM" },
  { id: "applications", label: "APPLICATIONS" },
  { id: "specialist", label: "SPECIALIST" },
  { id: "manager", label: "MANAGER" },
  { id: "visionpreneur", label: "VISIONPRENEUR" },
  { id: "agenda", label: "ÉVÉNEMENTS" },
] as const;

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/ultra-jobs",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/jobsultra/",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@UltraJobsPro",
  },
] as const;

function scrollToId(id: string): void {
  const element = document.getElementById(id);
  if (!element) {
    return;
  }

  const y = element.getBoundingClientRect().top + window.scrollY - 120;
  window.scrollTo({ top: y, behavior: "smooth" });
}

export function HomePageClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] =
    useState<BootcampProgram | null>(null);
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setSelectedProgram(null);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const headingClass = sora.className;

  return (
    <main className="min-h-screen bg-[#1E1E22] font-normal text-[#D9D9D9]">
      <header className="fixed inset-x-0 top-0 z-50 h-[66px] border-b border-white/10 bg-[#1E1E22]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-4 md:px-8">
          <button
            type="button"
            onClick={() => scrollToId("hero")}
            className={`${headingClass} text-2xl font-extrabold tracking-tight`}
          >
            <span className="text-white">Ultra</span>
            <span className="text-[#FF1F6D]">Jobs</span>
          </button>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Principal">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => scrollToId(link.href.replace("#", ""))}
                className="text-sm text-[#D9D9D9]/80 transition hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="rounded-xl bg-[#FF1F6D] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Admission
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="rounded-lg border border-white/10 px-3 py-2 md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <span className="text-lg text-white" aria-hidden>
              {mobileMenuOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>

        {mobileMenuOpen ? (
          <div className="border-t border-white/10 bg-[#1E1E22]/95 px-4 py-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => {
                    scrollToId(link.href.replace("#", ""));
                    setMobileMenuOpen(false);
                  }}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  scrollToId("contact");
                  setMobileMenuOpen(false);
                }}
                className="rounded-xl bg-[#FF1F6D] px-4 py-3 text-sm font-semibold text-white"
              >
                Admission
              </button>
            </div>
          </div>
        ) : null}
      </header>

      <RevealSection
        id="hero"
        className="mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-4 pb-16 pt-32 md:px-8"
      >
        <div className="mb-6 inline-flex w-fit items-center rounded-full border border-[#FF1F6D]/30 bg-[#FF1F6D]/10 px-4 py-2 text-sm font-medium text-[#FF1F6D]">
          Plateforme internationale premium — 18 à 36 ans
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.25em] text-[#D9D9D9]/60">
              UltraJobs — Département IPMD, Abidjan
            </p>

            <h1
              className={`${headingClass} max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-6xl`}
            >
              Accélérez votre croissance personnelle, votre réseau et vos
              revenus à l’échelle internationale.
            </h1>

            <p className="mt-6 max-w-2xl text-base font-light leading-8 text-[#D9D9D9]/85 md:text-lg md:font-normal">
              Bootcamps premium, Hub business, TravelBootcamps et parcours
              d’affiliation / closing — une expérience unique pour les jeunes
              professionnels ambitieux.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() => scrollToId("contact")}
                className="rounded-xl bg-[#FF1F6D] px-6 py-4 font-semibold text-white transition hover:opacity-90"
              >
                Demander une admission
              </button>
              <button
                type="button"
                onClick={() => scrollToId("bootcamps")}
                className="rounded-xl border border-[#D9D9D9]/20 bg-white/5 px-6 py-4 font-semibold text-[#D9D9D9] backdrop-blur-sm transition hover:border-[#FF1F6D]/40 hover:text-white"
              >
                Découvrir les programmes
              </button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { value: "5", label: "Niveaux bootcamp" },
                { value: "3", label: "Offres Hub" },
                { value: "8–15%", label: "Commissions closing" },
                { value: "XOF", label: "Paiements en FCFA" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                >
                  <p className={`${headingClass} text-2xl font-bold text-white`}>
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm text-[#D9D9D9]/70">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-[#FF1F6D]/20 blur-3xl" />
            <div className="absolute -bottom-10 right-0 h-48 w-48 rounded-full bg-[#FF1F6D]/10 blur-3xl" />

            <div className="relative rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-md">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#D9D9D9]/60">Écosystème membre</p>
                  <h2 className={`${headingClass} text-2xl font-bold text-white`}>
                    UltraJobs
                  </h2>
                </div>
                <div className="rounded-full bg-[#FF1F6D]/15 px-3 py-1 text-sm font-medium text-[#FF1F6D]">
                  Actif
                </div>
              </div>

              <div className="space-y-4">
                {[
                  ["Bootcamps", "Ecosystem → Visionpreneur"],
                  ["Hub Business", "Réseau • Opportunités • Closing"],
                  ["TravelBootcamps", "Immersion • Networking"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-[#1E1E22]/80 p-4"
                  >
                    <p className="text-sm text-[#D9D9D9]/60">{label}</p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-[#D9D9D9]/60">Hub Specialist</p>
                  <p className={`${headingClass} mt-2 text-xl font-bold text-white`}>
                    38 250 FCFA
                  </p>
                  <p className="text-sm text-[#D9D9D9]/60">/ mois</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-[#D9D9D9]/60">Ecosystem</p>
                  <p className={`${headingClass} mt-2 text-xl font-bold text-white`}>
                    285 000 FCFA
                  </p>
                  <p className="text-sm text-[#D9D9D9]/60">entrée</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      <section className="sticky top-[66px] z-40 border-y border-white/10 bg-[#1E1E22]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl gap-3 overflow-x-auto px-4 py-3 md:px-8">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => scrollToId(tab.id)}
              className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wide text-[#D9D9D9] transition hover:border-[#FF1F6D]/40 hover:text-white"
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <RevealSection
        id="bootcamps"
        className="mx-auto max-w-7xl px-4 py-20 md:px-8"
      >
        <div className="mb-10">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#FF1F6D]">
            UltraBootcamps
          </p>
          <h2
            className={`${headingClass} text-3xl font-extrabold text-white md:text-5xl`}
          >
            Programmes intensifs à forte valeur ajoutée
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {BOOTCAMP_PROGRAMS.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              headingClassName={headingClass}
              onOpenDetails={setSelectedProgram}
            />
          ))}
        </div>
      </RevealSection>

      <RevealSection id="hub" className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="mb-10">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#FF1F6D]">
            UltraJobs Hub
          </p>
          <h2
            className={`${headingClass} text-3xl font-extrabold text-white md:text-5xl`}
          >
            Réseau d’excellence, business et closing
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#D9D9D9]/75">
            Commissions sur closing : niveau 1 à 8 %, niveau 2 à 10 %, niveau 3
            à 15 %. Versement sous 72 h ouvrables (lundi–vendredi) ou mensuel —
            jamais le samedi, le dimanche ni les jours fériés en Côte d’Ivoire.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {HUB_PLANS.map((plan) => (
            <HubCard
              key={plan.name}
              plan={plan}
              headingClassName={headingClass}
            />
          ))}
        </div>
      </RevealSection>

      <RevealSection
        id="travel"
        className="mx-auto max-w-7xl px-4 py-20 md:px-8"
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#FF1F6D]">
              TravelBootcamps
            </p>
            <h2
              className={`${headingClass} text-3xl font-extrabold text-white md:text-5xl`}
            >
              Apprendre, réseauter et évoluer au cœur du monde
            </h2>
            <p className="mt-6 max-w-xl text-base font-light leading-8 text-[#D9D9D9]/85 md:font-normal">
              Des immersions dans des capitales sélectionnées pour combiner
              formation, culture, networking et ambition internationale.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Bootcamps dans des cadres premium",
                "Networking stratégique avec des profils à fort potentiel",
                "Ouverture internationale concrète",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#FF1F6D]/15 to-white/5 p-8 backdrop-blur-md">
            <div className="flex h-full min-h-[320px] flex-col justify-between rounded-[24px] border border-white/10 bg-[#1E1E22]/80 p-6">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-[#FF1F6D]">
                  International track
                </p>
                <h3
                  className={`${headingClass} mt-4 text-3xl font-bold text-white`}
                >
                  Une capitale, une nouvelle dynamique.
                </h3>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {["Specialist", "Manager", "Visionpreneur"].map((level) => (
                  <div
                    key={level}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center"
                  >
                    <p className="text-sm text-[#D9D9D9]/65">{level}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      <RevealSection
        id="agenda"
        className="mx-auto max-w-7xl px-4 py-20 md:px-8"
      >
        <div className="mb-10">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#FF1F6D]">
            Agenda
          </p>
          <h2
            className={`${headingClass} text-3xl font-extrabold text-white md:text-5xl`}
          >
            Événements & rencontres UltraJobs
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#D9D9D9]/75">
            Les dates précises (open days, masterclass, networking) sont
            communiquées par le département IPMD et dans votre espace membre
            après admission — nous ne publions pas de calendrier fictif en ligne.
          </p>
        </div>

        <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.03] p-12 text-center backdrop-blur-md">
          <p className={`${headingClass} text-xl font-bold text-white`}>
            Prochaines dates sur invitation
          </p>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#D9D9D9]/70">
            Déposez une demande d’admission ou contactez-nous : nous vous
            transmettons les créneaux conformes à votre profil et à votre
            parcours.
          </p>
          <button
            type="button"
            onClick={() => scrollToId("contact")}
            className="mt-8 rounded-xl bg-[#FF1F6D] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Contacter l’équipe admission
          </button>
        </div>
      </RevealSection>

      <RevealSection
        id="contact"
        className="mx-auto max-w-7xl px-4 py-20 md:px-8"
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#FF1F6D]">
              Contact & admission
            </p>
            <h2
              className={`${headingClass} text-3xl font-extrabold text-white md:text-5xl`}
            >
              Parlons de votre prochaine évolution.
            </h2>

            <div className="mt-8 space-y-3 text-[#D9D9D9]/85">
              <p>Abidjan — Côte d’Ivoire</p>
              <p>
                <a
                  href="tel:+2250566950808"
                  className="transition hover:text-[#FF1F6D]"
                >
                  (+225) 05 66 95 08 08
                </a>
              </p>
              <p>
                <a
                  href="tel:+2250708190791"
                  className="transition hover:text-[#FF1F6D]"
                >
                  (+225) 07 08 19 07 91
                </a>
              </p>
              <p>
                <a
                  href="mailto:hello@ultrajobs.pro"
                  className="transition hover:text-[#FF1F6D]"
                >
                  hello@ultrajobs.pro
                </a>
              </p>
              <p>
                <a
                  href="mailto:admission@ultrajobs.pro"
                  className="transition hover:text-[#FF1F6D]"
                >
                  admission@ultrajobs.pro
                </a>
              </p>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <p className="mb-4 text-sm text-[#D9D9D9]/65">
              Tous les champs sont validés avant envoi. Les montants affichés sur
              le site sont en FCFA (XOF).
            </p>
            <ContactAdmissionForm />
          </div>
        </div>
      </RevealSection>

      <footer className="border-t border-white/10 bg-black/20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-2 md:px-8 lg:grid-cols-4">
          <div>
            <h3 className={`${headingClass} text-2xl font-extrabold`}>
              <span className="text-white">Ultra</span>
              <span className="text-[#FF1F6D]">Jobs</span>
            </h3>
            <p className="mt-4 text-sm font-light leading-7 text-[#D9D9D9]/70 md:font-normal">
              SaaS premium international : bootcamps, Hub, travel et
              monétisation pour accélérer votre trajectoire.
            </p>
          </div>

          <div>
            <h4 className={`${headingClass} mb-4 font-bold text-white`}>
              Parcours
            </h4>
            <ul className="space-y-2 text-sm text-[#D9D9D9]/70">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId("bootcamps")}
                  className="text-left transition hover:text-white"
                >
                  Bootcamps
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId("hub")}
                  className="text-left transition hover:text-white"
                >
                  Hub
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId("travel")}
                  className="text-left transition hover:text-white"
                >
                  TravelBootcamps
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId("agenda")}
                  className="text-left transition hover:text-white"
                >
                  Agenda
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={`${headingClass} mb-4 font-bold text-white`}>
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[#D9D9D9]/70">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId("hero")}
                  className="text-left transition hover:text-white"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToId("contact")}
                  className="text-left transition hover:text-white"
                >
                  Contact & admission
                </button>
              </li>
              <li>
                <span className="text-[#D9D9D9]/50">À propos (bientôt)</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={`${headingClass} mb-4 font-bold text-white`}>
              Réseaux
            </h4>
            <ul className="space-y-2 text-sm text-[#D9D9D9]/70">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="transition hover:text-[#FF1F6D]"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li className="text-[#D9D9D9]/55">IPMD — Abidjan</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 px-4 py-5 text-center text-sm text-[#D9D9D9]/55">
          © {currentYear} UltraJobs — Département IPMD. Tous droits réservés.
        </div>
      </footer>

      {selectedProgram ? (
        <ProgramModal
          program={selectedProgram}
          headingClassName={headingClass}
          onClose={() => setSelectedProgram(null)}
          onRequestAdmission={() => {
            setSelectedProgram(null);
            scrollToId("contact");
          }}
        />
      ) : null}
    </main>
  );
}

export default HomePageClient;
