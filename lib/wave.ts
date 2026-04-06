const WAVE_BASE = "https://api.wave.com";

export type WaveCheckoutInput = {
  amountFCFA: number;
  errorUrl: string;
  successUrl: string;
  clientReference: string;
};

export type WaveCheckoutResponse = {
  wave_launch_url: string;
  id?: string;
};

export type WaveApiError = {
  message?: string;
  code?: string;
};

export type WaveWebhookPayload = {
  type?: string;
  data?: {
    object?: {
      client_reference?: string;
      payment_status?: string;
      amount?: string | number;
      currency?: string;
    };
  };
};

export class WaveClientError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "WaveClientError";
  }
}

function requireWaveKey(): string {
  const k = process.env.WAVE_API_KEY;
  if (!k?.trim()) {
    throw new Error("Missing required environment variable: WAVE_API_KEY");
  }
  return k.trim();
}

async function waveRequest<T>(path: string, body: unknown): Promise<T> {
  const url = `${WAVE_BASE}${path.startsWith("/") ? path : `/${path}`}`;
  const headers: Record<string, string> = {
    Authorization: `Bearer ${requireWaveKey()}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });
  } catch (e) {
    throw new WaveClientError(
      e instanceof Error ? e.message : "Wave network error",
      0,
      e,
    );
  }

  const text = await response.text();
  let parsed: unknown;
  try {
    parsed = text.length > 0 ? (JSON.parse(text) as unknown) : null;
  } catch {
    throw new WaveClientError("Invalid JSON from Wave", response.status, {
      raw: text.slice(0, 500),
    });
  }

  if (!response.ok) {
    let msg = `Wave HTTP ${response.status}`;
    if (
      parsed !== null &&
      typeof parsed === "object" &&
      "message" in parsed
    ) {
      const m = (parsed as WaveApiError).message;
      if (typeof m === "string" && m.length > 0) {
        msg = m;
      }
    }
    throw new WaveClientError(msg, response.status, parsed);
  }

  return parsed as T;
}

export async function createWaveCheckout(
  input: WaveCheckoutInput,
): Promise<WaveCheckoutResponse> {
  try {
    const amount = String(Math.round(input.amountFCFA));
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      throw new WaveClientError("Invalid amountFCFA", 0, input.amountFCFA);
    }

    const payload = {
      amount,
      currency: "XOF",
      error_url: input.errorUrl,
      success_url: input.successUrl,
      client_reference: input.clientReference,
    };

    const data = await waveRequest<WaveCheckoutResponse>(
      "/v1/checkout/sessions",
      payload,
    );

    if (
      !data ||
      typeof data.wave_launch_url !== "string" ||
      data.wave_launch_url.length === 0
    ) {
      throw new WaveClientError("Missing wave_launch_url in Wave response", 0, data);
    }

    return data;
  } catch (e) {
    if (e instanceof WaveClientError) {
      throw e;
    }
    throw new WaveClientError(
      e instanceof Error ? e.message : "createWaveCheckout failed",
      0,
      e,
    );
  }
}
