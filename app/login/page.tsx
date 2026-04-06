import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-6 py-16">
      <h1 className="font-[family-name:var(--font-sora)] text-2xl font-semibold text-white">
        Connexion
      </h1>
      <p className="mt-2 text-sm text-white/65">
        Connectez-vous pour accéder à votre espace UltraJobs. Cette page sera
        reliée à votre flux d’authentification Xano.
      </p>
      <Link
        href="/"
        className="mt-8 text-sm font-medium text-[#FF1F6D] hover:underline"
      >
        ← Retour à l’accueil
      </Link>
    </main>
  );
}
