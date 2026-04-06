const PAYSTACK_BASE = "https://api.paystack.co";

export type PaystackChannel = "card" | "mobile_money" | "bank_transfer";

export type PaystackMetadata = Record<
  string,
  string | number | boolean | null
>;

export type PaystackInitializeInput = {
  email: string;
  amountFCFA: number;
  reference: string;
  metadata?: PaystackMetadata;
  callbackUrl?: string;
};

export type PaystackInitializeData = {
  authorization_url: string;
  access_code: string;
  reference: string;
};

export type PaystackApiResponse<T> = {
  status: boolean;
  message: string;
  data: T;
};

export type PaystackVerifyData = {
  reference: string;
  status: string;
  amount: number;
  currency: string;
  paid_at?: string;
  customer?: { email?: string };
  metadata?: PaystackMetadata;
};

export type PaystackInitializeResponse = PaystackApiResponse<PaystackInitializeData>;

export type PaystackVerifyResponse = PaystackApiResponse<PaystackVerifyData>;

export class PaystackError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "PaystackError";
  }
}

function requireSecret(): string {
  const k = process.env.PAYSTACK_SECRET_KEY;
  if (!k?.trim()) {
    throw new Error("Missing required environment variable: PAYSTACK_SECRET_KEY");
  }
  return k.trim();
}

async function paystackFetch<T>(
  path: string,
  init: RequestInit & { method: string; body?: string },
): Promise<T> {
  const secret = requireSecret();
  const url = `${PAYSTACK_BASE}${path.startsWith("/") ? path : `/${path}`}`;
  const headers: Record<string, string> = {
    Authorization: `Bearer ${secret}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  let response: Response;
  try {
    response = await fetch(url, { ...init, headers });
  } catch (e) {
    throw new PaystackError(
      e instanceof Error ? e.message : "Paystack network error",
      0,
      e,
    );
  }

  const text = await response.text();
  let parsed: unknown;
  try {
    parsed = text.length > 0 ? (JSON.parse(text) as unknown) : null;
  } catch {
    throw new PaystackError("Invalid JSON from Paystack", response.status, {
      raw: text.slice(0, 500),
    });
  }

  if (!response.ok) {
    const msg =
      parsed !== null &&
      typeof parsed === "object" &&
      "message" in parsed &&
      typeof (parsed as { message: unknown }).message === "string"
        ? (parsed as { message: string }).message
        : `Paystack HTTP ${response.status}`;
    throw new PaystackError(msg, response.status, parsed);
  }

  return parsed as T;
}

function assertPaystackEnvelope<T>(
  parsed: PaystackApiResponse<T>,
  label: string,
): asserts parsed is PaystackApiResponse<T> & { status: true; data: T } {
  if (
    !parsed ||
    typeof parsed !== "object" ||
    parsed.status !== true ||
    parsed.data === undefined ||
    parsed.data === null
  ) {
    throw new PaystackError(`Unexpected Paystack response: ${label}`, 0, parsed);
  }
}

export async function initializePayment(
  input: PaystackInitializeInput,
): Promise<PaystackInitializeData> {
  try {
    const amount = Math.round(input.amountFCFA * 100);
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new PaystackError("Invalid amountFCFA", 0, input.amountFCFA);
    }

    const body = {
      email: input.email,
      amount,
      reference: input.reference,
      currency: "XOF",
      channels: ["card", "mobile_money", "bank_transfer"] as PaystackChannel[],
      metadata: input.metadata ?? {},
      callback_url: input.callbackUrl,
    };

    const parsed = await paystackFetch<PaystackInitializeResponse>(
      "/transaction/initialize",
      {
        method: "POST",
        body: JSON.stringify(body),
      },
    );
    assertPaystackEnvelope(parsed, "initialize");
    return parsed.data;
  } catch (e) {
    if (e instanceof PaystackError) {
      throw e;
    }
    throw new PaystackError(
      e instanceof Error ? e.message : "initializePayment failed",
      0,
      e,
    );
  }
}

export async function verifyPayment(
  reference: string,
): Promise<PaystackVerifyData> {
  try {
    const enc = encodeURIComponent(reference);
    const parsed = await paystackFetch<PaystackVerifyResponse>(
      `/transaction/verify/${enc}`,
      { method: "GET" },
    );
    assertPaystackEnvelope(parsed, "verify");
    return parsed.data;
  } catch (e) {
    if (e instanceof PaystackError) {
      throw e;
    }
    throw new PaystackError(
      e instanceof Error ? e.message : "verifyPayment failed",
      0,
      e,
    );
  }
}
