import { createHmac, timingSafeEqual } from "node:crypto";
import { runGatewayPaymentSuccessPipeline } from "@/lib/payment-pipeline";

export const runtime = "nodejs";

function requireWaveWebhookSecret(): string {
  const k = process.env.WAVE_WEBHOOK_SECRET?.trim();
  if (!k) {
    throw new Error("Missing WAVE_WEBHOOK_SECRET");
  }
  return k;
}

function parseWaveSignature(header: string | null): string | null {
  if (!header) {
    return null;
  }
  const trimmed = header.trim();
  if (trimmed.startsWith("sha256=")) {
    return trimmed.slice("sha256=".length);
  }
  return trimmed;
}

function safeEqualDigestHex(a: string, b: string): boolean {
  try {
    const ba = Buffer.from(a, "hex");
    const bb = Buffer.from(b, "hex");
    if (ba.length !== bb.length || ba.length === 0) {
      return false;
    }
    return timingSafeEqual(ba, bb);
  } catch {
    return false;
  }
}

export async function POST(request: Request): Promise<Response> {
  let rawBody = "";
  try {
    rawBody = await request.text();
    const headerSig = request.headers.get("wave-signature");
    const received = parseWaveSignature(headerSig);
    const secret = requireWaveWebhookSecret();
    const expectedHex = createHmac("sha256", secret)
      .update(rawBody)
      .digest("hex");

    if (!received || !safeEqualDigestHex(expectedHex, received)) {
      console.error("[wave webhook] Invalid signature");
      return new Response("Invalid signature", { status: 401 });
    }

    let payload: unknown;
    try {
      payload = rawBody.length > 0 ? (JSON.parse(rawBody) as unknown) : null;
    } catch (e) {
      console.error("[wave webhook] JSON parse", e);
      return new Response("OK", { status: 200 });
    }

    const type =
      payload !== null &&
      typeof payload === "object" &&
      "type" in payload &&
      typeof (payload as { type: unknown }).type === "string"
        ? (payload as { type: string }).type
        : "";

    const data =
      payload !== null &&
      typeof payload === "object" &&
      "data" in payload
        ? (payload as { data: unknown }).data
        : undefined;

    const obj =
      data !== null &&
      typeof data === "object" &&
      "object" in data &&
      typeof (data as { object: unknown }).object === "object"
        ? (data as { object: Record<string, unknown> }).object
        : undefined;

    const paymentStatus =
      obj && typeof obj.payment_status === "string"
        ? obj.payment_status
        : "";
    const reference =
      obj && typeof obj.client_reference === "string"
        ? obj.client_reference
        : "";

    const amountRaw = obj?.amount;
    let amountFcfa: number | undefined;
    if (typeof amountRaw === "number" && Number.isFinite(amountRaw)) {
      amountFcfa = Math.round(amountRaw);
    } else if (typeof amountRaw === "string" && amountRaw.trim() !== "") {
      const n = Number(amountRaw);
      if (Number.isFinite(n)) {
        amountFcfa = Math.round(n);
      }
    }

    if (
      type === "checkout.session.completed" &&
      paymentStatus === "succeeded" &&
      reference
    ) {
      await runGatewayPaymentSuccessPipeline({
        reference,
        provider: "wave",
        amountFcfa,
        externalEvent: type,
      });
    }

    return new Response("OK", { status: 200 });
  } catch (e) {
    console.error("[wave webhook]", e);
    return new Response("OK", { status: 200 });
  }
}
