import { createHmac, timingSafeEqual } from "node:crypto";
import {
  runGatewayPaymentFailedPipeline,
  runGatewayPaymentRefundedPipeline,
  runGatewayPaymentSuccessPipeline,
} from "@/lib/payment-pipeline";

export const runtime = "nodejs";

function requirePaystackSecret(): string {
  const k = process.env.PAYSTACK_SECRET_KEY?.trim();
  if (!k) {
    throw new Error("Missing PAYSTACK_SECRET_KEY");
  }
  return k;
}

function safeEqualHex(a: string, b: string): boolean {
  try {
    const ba = Buffer.from(a, "utf8");
    const bb = Buffer.from(b, "utf8");
    if (ba.length !== bb.length) {
      return false;
    }
    return timingSafeEqual(ba, bb);
  } catch {
    return false;
  }
}

function readNestedString(
  root: unknown,
  path: string[],
): string | undefined {
  let cur: unknown = root;
  for (const key of path) {
    if (cur === null || typeof cur !== "object") {
      return undefined;
    }
    cur = (cur as Record<string, unknown>)[key];
  }
  return typeof cur === "string" ? cur : undefined;
}

function readNestedNumber(
  root: unknown,
  path: string[],
): number | undefined {
  let cur: unknown = root;
  for (const key of path) {
    if (cur === null || typeof cur !== "object") {
      return undefined;
    }
    cur = (cur as Record<string, unknown>)[key];
  }
  if (typeof cur === "number" && Number.isFinite(cur)) {
    return cur;
  }
  return undefined;
}

export async function POST(request: Request): Promise<Response> {
  let rawBody = "";
  try {
    rawBody = await request.text();
    const signature = request.headers.get("x-paystack-signature");
    const secret = requirePaystackSecret();
    const expected = createHmac("sha512", secret).update(rawBody).digest("hex");

    if (!signature || !safeEqualHex(expected, signature)) {
      console.error("[paystack webhook] Invalid signature");
      return new Response("Invalid signature", { status: 401 });
    }

    let payload: unknown;
    try {
      payload = rawBody.length > 0 ? (JSON.parse(rawBody) as unknown) : null;
    } catch (e) {
      console.error("[paystack webhook] JSON parse", e);
      return new Response("OK", { status: 200 });
    }

    const event =
      payload !== null &&
      typeof payload === "object" &&
      "event" in payload &&
      typeof (payload as { event: unknown }).event === "string"
        ? (payload as { event: string }).event
        : "";

    const data =
      payload !== null &&
      typeof payload === "object" &&
      "data" in payload
        ? (payload as { data: unknown }).data
        : undefined;

    const reference = readNestedString(data, ["reference"]);
    const email = readNestedString(data, ["customer", "email"]);
    const amountSubunit = readNestedNumber(data, ["amount"]);
    const amountFcfa =
      amountSubunit !== undefined ? Math.round(amountSubunit / 100) : undefined;

    let metadata: Record<string, string | number | boolean | null> | undefined;
    if (data !== null && typeof data === "object") {
      const rawMeta = (data as Record<string, unknown>).metadata;
      if (typeof rawMeta === "string" && rawMeta.length > 0) {
        try {
          const m = JSON.parse(rawMeta) as unknown;
          if (m && typeof m === "object" && !Array.isArray(m)) {
            metadata = m as Record<string, string | number | boolean | null>;
          }
        } catch {
          metadata = undefined;
        }
      } else if (
        rawMeta !== null &&
        typeof rawMeta === "object" &&
        !Array.isArray(rawMeta)
      ) {
        metadata = rawMeta as Record<string, string | number | boolean | null>;
      }
    }

    if (event === "charge.success" && reference) {
      await runGatewayPaymentSuccessPipeline({
        reference,
        provider: "paystack",
        email,
        amountFcfa,
        externalEvent: event,
        metadata,
      });
    } else if (event === "charge.failed" && reference) {
      await runGatewayPaymentFailedPipeline({
        reference,
        provider: "paystack",
        email,
        amountFcfa,
        externalEvent: event,
        metadata,
      });
    } else if (event === "refund.processed" && reference) {
      await runGatewayPaymentRefundedPipeline({
        reference,
        provider: "paystack",
        email,
        amountFcfa,
        externalEvent: event,
        metadata,
      });
    }

    return new Response("OK", { status: 200 });
  } catch (e) {
    console.error("[paystack webhook]", e);
    return new Response("OK", { status: 200 });
  }
}
