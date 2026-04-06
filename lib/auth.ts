import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export const AUTH_COOKIE_NAME = "ultrajobs-token";

const WEEK_SECONDS = 60 * 60 * 24 * 7;

function parseCookieHeader(
  cookieHeader: string | null,
  name: string,
): string | null {
  if (!cookieHeader) {
    return null;
  }
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) {
      continue;
    }
    const eq = trimmed.indexOf("=");
    if (eq === -1) {
      continue;
    }
    const key = trimmed.slice(0, eq).trim();
    if (key !== name) {
      continue;
    }
    let value = trimmed.slice(eq + 1).trim();
    if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
      value = value.slice(1, -1);
    }
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  }
  return null;
}

/**
 * Définit le cookie JWT httpOnly (7 jours).
 */
export function setAuthCookie(token: string, response: NextResponse): NextResponse {
  response.cookies.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: WEEK_SECONDS,
  });
  return response;
}

/**
 * Lit le JWT depuis une requête serveur (NextRequest, Request route handler, etc.).
 */
export function getAuthToken(request: NextRequest | Request): string | null {
  if (
    "cookies" in request &&
    typeof (request as NextRequest).cookies?.get === "function"
  ) {
    const v = (request as NextRequest).cookies.get(AUTH_COOKIE_NAME)?.value;
    if (v) {
      return v;
    }
  }
  return parseCookieHeader(request.headers.get("cookie"), AUTH_COOKIE_NAME);
}

/**
 * Supprime le cookie d’authentification.
 */
export function removeAuthCookie(response: NextResponse): NextResponse {
  response.cookies.set(AUTH_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
