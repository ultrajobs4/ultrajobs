export function requireAppUrl(): string {
  const u = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (!u) {
    throw new Error("Missing required environment variable: NEXT_PUBLIC_APP_URL");
  }
  return u.replace(/\/$/, "");
}
