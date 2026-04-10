/**
 * Client HTTP typé pour l’API Xano UltraJobs (App Router, fetch natif).
 */

import type { AdmissionFormValues } from "@/lib/schemas/admission";
import { COUNTRIES_RESIDENCE } from "@/lib/countries-residence";
import { combineInternationalPhone } from "@/lib/phone-dial-codes";

export type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

export type Nullable<T> = T | null;

export interface ApiErrorShape {
  message?: string;
  code?: string;
  errors?: Record<string, string[]>;
}

export type ApiSuccess<T> = { data: T };

/** Auth */

export type RegisterInput = {
  email: string;
  password: string;
  firstName: string;
  lastName?: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type AuthUser = {
  id: string;
  email: string;
  firstName: string;
  lastName?: string;
  role?: string;
  createdAt: string;
};

export type AuthResponse = {
  token: string;
  refreshToken?: string;
  user: AuthUser;
};

export type RefreshTokenResponse = {
  token: string;
  refreshToken?: string;
};

/** Programmes */

export type ProgramCategory = "bootcamps" | "hub" | "travel" | "events";

export type Program = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: ProgramCategory;
  status: "draft" | "published" | "archived";
  priceFcfa: number;
  createdAt: string;
  updatedAt: string;
};

export type ProgramSession = {
  id: string;
  programSlug: string;
  label: string;
  startsAt: string;
  endsAt: string;
  capacity: number;
  enrolled: number;
};

/** Inscriptions */

export type AdmissionInput = {
  fullName: string;
  email: string;
  phone: string;
  message: string;
  topic: ProgramCategory;
  programSlug?: string;
};

export type PublicAdmissionLeadInput = {
  civilite: string;
  prenom: string;
  nom_de_famille: string;
  date_de_naissance: string;
  email: string;
  telephone: string;
  whatsapp?: string;
  pays: string;
  programme: string;
  bootcamp: string;
  langue_certificat: string;
  preference_de_format?: string;
  schedule_preference?: string;
  message?: string;
  conditions_acceptees: boolean;
  topic: ProgramCategory;
};

export type Enrollment = {
  id: string;
  programSlug?: string;
  status: "pending" | "admitted" | "active" | "completed" | "cancelled";
  applicantEmail: string;
  applicantName: string;
  createdAt: string;
  updatedAt: string;
};

/** Paiements */

export type PaymentInitiationInput = {
  enrollmentId?: string;
  amountFcfa: number;
  email: string;
  reference: string;
  callbackUrl?: string;
  metadata?: Record<string, string | number | boolean | null>;
};

export type PaymentInitiationResponse = {
  authorizationUrl?: string;
  reference: string;
  accessCode?: string;
};

export type PaymentVerificationResponse = {
  status: "success" | "failed" | "pending";
  reference: string;
  amountFcfa: number;
  paidAt?: string;
};

export type Payment = {
  id: string;
  reference: string;
  status: "pending" | "succeeded" | "failed" | "refunded";
  amountFcfa: number;
  provider?: "paystack" | "wave";
  enrollmentId?: string;
  createdAt: string;
  updatedAt: string;
};

/** Commissions */

export type PayoutMode = "bank_transfer" | "mobile_money" | "wallet";

export type Commission = {
  id: string;
  programTitle: string;
  amountFcfa: number;
  status: "pending" | "available" | "paid";
  earnedAt: string;
};

export type CommissionSummary = {
  availableFcfa: number;
  pendingFcfa: number;
  paidFcfa: number;
  payoutMode: PayoutMode;
};

/** Événements */

export type Event = {
  id: string;
  slug: string;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
  location?: string;
  status: "draft" | "published" | "cancelled";
  createdAt: string;
};

export type EventRegistrationInput = {
  fullName: string;
  email: string;
  phone?: string;
};

export type EventRegistrationResponse = {
  id: string;
  eventId: string;
  status: "registered" | "waitlist";
};

/** Webhooks / orchestration (clé API instance) */

export type GatewayPaymentWebhookPayload = {
  reference: string;
  provider: "paystack" | "wave";
  status: "succeeded" | "failed" | "refunded";
  email?: string;
  amountFcfa?: number;
  externalEvent?: string;
  metadata?: Record<string, string | number | boolean | null>;
};

export type PendingPaymentRecordInput = {
  reference: string;
  amountFcfa: number;
  provider: "paystack" | "wave";
  email?: string;
  enrollmentId?: string;
  successUrl?: string;
  errorUrl?: string;
  metadata?: Record<string, string | number | boolean | null>;
};

export class XanoError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "XanoError";
  }
}

function requireEnv(name: keyof NodeJS.ProcessEnv): string {
  const v = process.env[name];
  if (v === undefined || v.trim() === "") {
    throw new Error(
      `Missing required environment variable: ${String(name)}. ` +
        `Set it in your environment (e.g. .env.local) and restart the server.`,
    );
  }
  return v.trim();
}

export function buildUrl(
  baseUrl: string,
  path: string,
  query?: Record<string, string | number | boolean | undefined>,
): string {
  const base = baseUrl.replace(/\/$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${base}${cleanPath}`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

type RequestOptions<TBody> = {
  query?: Record<string, string | number | boolean | undefined>;
  body?: TBody;
  /** JWT utilisateur ; sinon la clé API instance est utilisée en Bearer. */
  token?: string;
};

async function rawRequest<TResponse, TBody = undefined>(
  method: HttpMethod,
  path: string,
  options: RequestOptions<TBody> = {},
): Promise<TResponse> {
  const baseUrl = requireEnv("XANO_BASE_URL");
  const apiKey = requireEnv("XANO_API_KEY");
  const url = buildUrl(baseUrl, path, options.query);
  const bearer = options.token ?? apiKey;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: `Bearer ${bearer}`,
  };

  const hasBody =
    options.body !== undefined &&
    method !== "GET" &&
    method !== "DELETE";

  const response = await fetch(url, {
    method,
    headers,
    body: hasBody ? JSON.stringify(options.body) : undefined,
  });

  const text = await response.text();
  let parsed: unknown;
  try {
    parsed = text.length > 0 ? (JSON.parse(text) as unknown) : null;
  } catch {
    throw new XanoError("Invalid JSON response from Xano", response.status, {
      raw: text.slice(0, 500),
    });
  }

  if (!response.ok) {
    if (path === "/admissions") {
      console.error("[xano] request failed", {
        method,
        url,
        status: response.status,
        response: parsed,
      });
    }
    const apiError =
      parsed !== null &&
      typeof parsed === "object" &&
      "message" in parsed
        ? (parsed as ApiErrorShape).message
        : undefined;
    throw new XanoError(
      apiError ?? `Xano request failed with status ${response.status}`,
      response.status,
      parsed,
    );
  }

  return parsed as TResponse;
}

async function request<TResponse, TBody = undefined>(
  method: HttpMethod,
  path: string,
  options: RequestOptions<TBody> = {},
): Promise<TResponse> {
  try {
    return await rawRequest<TResponse, TBody>(method, path, options);
  } catch (error) {
    if (error instanceof XanoError) {
      throw error;
    }
    if (error instanceof TypeError) {
      throw new XanoError("Network error while calling Xano", 0, {
        cause: error.message,
      });
    }
    throw new XanoError(
      error instanceof Error ? error.message : "Unknown Xano error",
      0,
      error,
    );
  }
}

export function xanoClient(token?: string) {
  return {
    token,
    getMe: () => getMe(token ?? ""),
    getMyEnrollments: () => getMyEnrollments(token ?? ""),
    getMyPayments: () => getMyPayments(token ?? ""),
    getMyCommissions: () => getMyCommissions(token ?? ""),
    getCommissionSummary: () => getCommissionSummary(token ?? ""),
  };
}

/** Auth */

export async function register(data: RegisterInput): Promise<AuthResponse> {
  try {
    return await request<AuthResponse, RegisterInput>("POST", "/auth/register", {
      body: data,
    });
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("register failed", 0, e);
  }
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  try {
    return await request<AuthResponse, LoginInput>("POST", "/auth/login", {
      body: { email, password },
    });
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("login failed", 0, e);
  }
}

export async function getMe(token: string): Promise<AuthUser> {
  try {
    return await request<AuthUser>("GET", "/auth/me", { token });
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("getMe failed", 0, e);
  }
}

export async function refreshToken(
  refreshTokenValue: string,
): Promise<RefreshTokenResponse> {
  try {
    return await request<RefreshTokenResponse, { refreshToken: string }>(
      "POST",
      "/auth/refresh",
      { body: { refreshToken: refreshTokenValue } },
    );
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("refreshToken failed", 0, e);
  }
}

/** Programmes */

export async function getPrograms(category?: ProgramCategory): Promise<Program[]> {
  try {
    return await request<Program[]>("GET", "/programs", {
      query: category !== undefined ? { category } : undefined,
    });
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("getPrograms failed", 0, e);
  }
}

export async function getProgramBySlug(slug: string): Promise<Program> {
  try {
    return await request<Program>(
      "GET",
      `/programs/${encodeURIComponent(slug)}`,
    );
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("getProgramBySlug failed", 0, e);
  }
}

export async function getProgramSessions(slug: string): Promise<ProgramSession[]> {
  try {
    return await request<ProgramSession[]>(
      "GET",
      `/programs/${encodeURIComponent(slug)}/sessions`,
    );
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("getProgramSessions failed", 0, e);
  }
}

/** Inscriptions */

export async function submitAdmission(
  data: AdmissionInput,
  token: string,
): Promise<Enrollment> {
  try {
    return await request<Enrollment, AdmissionInput>(
      "POST",
      "/enrollments/apply",
      { body: data, token },
    );
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("submitAdmission failed", 0, e);
  }
}

export async function getMyEnrollments(token: string): Promise<Enrollment[]> {
  try {
    return await request<Enrollment[]>("GET", "/enrollments/mine", { token });
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("getMyEnrollments failed", 0, e);
  }
}

/** Paiements */

export async function initiatePayment(
  data: PaymentInitiationInput,
  token: string,
): Promise<PaymentInitiationResponse> {
  try {
    return await request<PaymentInitiationResponse, PaymentInitiationInput>(
      "POST",
      "/payments/initiate",
      { body: data, token },
    );
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("initiatePayment failed", 0, e);
  }
}

export async function verifyPayment(
  reference: string,
  token: string,
): Promise<PaymentVerificationResponse> {
  try {
    return await request<PaymentVerificationResponse, { reference: string }>(
      "POST",
      "/payments/verify",
      { body: { reference }, token },
    );
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("verifyPayment failed", 0, e);
  }
}

export async function getMyPayments(token: string): Promise<Payment[]> {
  try {
    return await request<Payment[]>("GET", "/payments/mine", { token });
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("getMyPayments failed", 0, e);
  }
}

/** Commissions */

export async function getMyCommissions(token: string): Promise<Commission[]> {
  try {
    return await request<Commission[]>("GET", "/commissions/mine", { token });
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("getMyCommissions failed", 0, e);
  }
}

export async function getCommissionSummary(token: string): Promise<CommissionSummary> {
  try {
    return await request<CommissionSummary>("GET", "/commissions/summary", {
      token,
    });
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("getCommissionSummary failed", 0, e);
  }
}

export async function updatePayoutMode(
  mode: PayoutMode,
  token: string,
): Promise<{ success: boolean; mode: PayoutMode }> {
  try {
    return await request<
      { success: boolean; mode: PayoutMode },
      { mode: PayoutMode }
    >("PATCH", "/commissions/payout-mode", { body: { mode }, token });
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("updatePayoutMode failed", 0, e);
  }
}

/** Événements */

export async function getEvents(month?: number, year?: number): Promise<Event[]> {
  try {
    return await request<Event[]>("GET", "/events", {
      query:
        month !== undefined || year !== undefined
          ? { month, year }
          : undefined,
    });
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("getEvents failed", 0, e);
  }
}

export async function getEventById(id: string): Promise<Event> {
  try {
    return await request<Event>("GET", `/events/${encodeURIComponent(id)}`);
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("getEventById failed", 0, e);
  }
}

export async function registerToEvent(
  eventId: string,
  data: EventRegistrationInput,
  token: string,
): Promise<EventRegistrationResponse> {
  try {
    return await request<
      EventRegistrationResponse,
      EventRegistrationInput
    >("POST", `/events/${encodeURIComponent(eventId)}/register`, {
      body: data,
      token,
    });
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("registerToEvent failed", 0, e);
  }
}

/** API interne (instance key) — webhooks Next.js */

export async function recordPendingPayment(
  input: PendingPaymentRecordInput,
): Promise<void> {
  try {
    await request<Record<string, never>, PendingPaymentRecordInput>(
      "POST",
      "/payments/internal/pending",
      { body: input },
    );
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("recordPendingPayment failed", 0, e);
  }
}

export async function applyGatewayPaymentWebhook(
  payload: GatewayPaymentWebhookPayload,
): Promise<void> {
  try {
    await request<Record<string, never>, GatewayPaymentWebhookPayload>(
      "POST",
      "/payments/internal/webhook",
      { body: payload },
    );
  } catch (e) {
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("applyGatewayPaymentWebhook failed", 0, e);
  }
}

/** Formulaire admission public (sans JWT) — clé API */

export async function submitPublicAdmissionLead(
  data: PublicAdmissionLeadInput,
): Promise<Enrollment> {
  try {
    const payload = {
      civilite: data.civilite,
      "civilité": data.civilite,
      civility: data.civilite,
      prenom: data.prenom,
      "prénom": data.prenom,
      first_name: data.prenom,
      nom_de_famille: data.nom_de_famille,
      last_name: data.nom_de_famille,
      date_de_naissance: data.date_de_naissance,
      date_of_birth: data.date_de_naissance,
      date_of_birth_iso: data.date_de_naissance,
      date_of_birth_ymd: data.date_de_naissance,
      email: data.email,
      telephone: data.telephone,
      "téléphone": data.telephone,
      phone: data.telephone,
      whatsapp: data.whatsapp,
      WhatsApp: data.whatsapp,
      pays: data.pays,
      country: data.pays,
      programme: data.programme,
      program_requested: data.programme,
      bootcamp: data.bootcamp,
      level_requested: data.bootcamp,
      langue_certificat: data.langue_certificat,
      certificate_language: data.langue_certificat,
      preference_de_format: data.preference_de_format,
      format_preference: data.preference_de_format,
      schedule_preference: data.schedule_preference,
      message: data.message,
      conditions_acceptees: data.conditions_acceptees,
      terms_accepted: data.conditions_acceptees,
      topic: data.topic,
    };
    const res = await request<Enrollment, typeof payload>("POST", "/admissions", {
      body: payload,
    });
    return res;
  } catch (e) {
    console.error("[xano] submitPublicAdmissionLead failed", {
      error: e,
      email: data.email,
      topic: data.topic,
    });
    if (e instanceof XanoError) {
      throw e;
    }
    throw new XanoError("submitPublicAdmissionLead failed", 0, e);
  }
}

/** Compat formulaire marketing (Server Action) — retour { data, error } */

export type XanoResult<T> =
  | { data: T; error: null }
  | { data: null; error: string };

export async function submitAdmissionLead(
  payload: AdmissionFormValues,
): Promise<XanoResult<Enrollment>> {
  try {
    const telephone = combineInternationalPhone(
      payload.telephone_dial_code,
      payload.telephone_local,
    );

    const whatsappLocal = payload.whatsapp_local?.trim();
    const whatsappDial = payload.whatsapp_dial_code?.trim();
    const whatsapp = whatsappLocal
      ? combineInternationalPhone(whatsappDial ?? "", whatsappLocal)
      : undefined;

    const year = payload.birthYear.padStart(4, "0");
    const month = payload.birthMonth.padStart(2, "0");
    const day = payload.birthDay.padStart(2, "0");
    const date_de_naissance = `${year}-${month}-${day}`;

    const baseMessage = payload.message?.trim();
    const message = baseMessage && baseMessage.length > 0 ? baseMessage : undefined;

    const data = await submitPublicAdmissionLead({
      civilite: payload.civilite,
      prenom: payload.prenom,
      nom_de_famille: payload.nom_de_famille,
      date_de_naissance,
      email: payload.email,
      telephone,
      whatsapp,
      pays: payload.pays,
      programme: payload.programme,
      bootcamp: payload.bootcamp,
      langue_certificat: payload.langue_certificat,
      preference_de_format: payload.preference_de_format || undefined,
      schedule_preference: payload.schedule_preference || undefined,
      message,
      conditions_acceptees: payload.conditions_acceptees === "on",
      topic: payload.topic,
    });
    return { data, error: null };
  } catch (err) {
    console.error("[xano] submitAdmissionLead", err);
    const message =
      err instanceof XanoError
        ? err.message
        : "Impossible d’enregistrer votre demande pour le moment. Réessayez plus tard ou contactez admission@ultrajobs.pro.";
    return { data: null, error: message };
  }
}
