import Link from "next/link";

export default function DashboardHomePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-[family-name:var(--font-sora)] text-2xl font-semibold text-white">
        Dashboard
      </h1>
      <p className="mt-2 text-sm text-white/65">
        Espace protégé par middleware (cookie{" "}
        <code className="rounded bg-white/10 px-1">ultrajobs-token</code>).
      </p>
      <Link
        href="/"
        className="mt-8 inline-block text-sm font-medium text-[#FF1F6D] hover:underline"
      >
        ← Accueil public
      </Link>
    </main>
  );
}
