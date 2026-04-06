import { initializePayment } from "@/lib/paystack";
import { recordPendingPayment } from "@/lib/xano";
import { generatePaymentReference } from "@/lib/payment-reference";
import { requireAppUrl } from "@/lib/app-url";

export const runtime = "nodejs";

type InitiateBody = {
  email?: string;
  amountFCFA?: number;
  reference?: string;
  metadata?: Record<string, string | number | boolean | null>;
  callbackUrl?: string;
  enrollmentId?: string;
};

function readJson(body: unknown): InitiateBody {
  if (body === null || typeof body !== "object") {
    return {};
  }
  return body as InitiateBody;
}

export async function POST(request: Request): Promise<Response> {
  try {
    const raw = await request.text();
    let parsed: unknown;
    try {
      parsed = raw.length > 0 ? (JSON.parse(raw) as unknown) : {};
    } catch {
      return Response.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const body = readJson(parsed);
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const amountFCFA =
      typeof body.amountFCFA === "number" && Number.isFinite(body.amountFCFA)
        ? body.amountFCFA
        : NaN;

    if (!email || !email.includes("@")) {
      return Response.json({ error: "Valid email is required" }, { status: 400 });
    }
    if (!Number.isFinite(amountFCFA) || amountFCFA <= 0) {
      return Response.json({ error: "Valid amountFCFA is required" }, { status: 400 });
    }

    const reference =
      typeof body.reference === "string" && body.reference.trim().length > 0
        ? body.reference.trim()
        : generatePaymentReference();

    const base = requireAppUrl();
    const callbackUrl =
      typeof body.callbackUrl === "string" && body.callbackUrl.startsWith("http")
        ? body.callbackUrl
        : `${base}/dashboard/payments`;

    try {
      await recordPendingPayment({
        reference,
        amountFcfa: amountFCFA,
        provider: "paystack",
        email,
        enrollmentId:
          typeof body.enrollmentId === "string" ? body.enrollmentId : undefined,
        metadata: body.metadata,
      });
    } catch (e) {
      console.error("[paystack initiate] Xano pending record", e);
    }

    const init = await initializePayment({
      email,
      amountFCFA,
      reference,
      metadata: body.metadata ?? {},
      callbackUrl,
    });

    return Response.json({
      authorizationUrl: init.authorization_url,
      accessCode: init.access_code,
      reference: init.reference,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Initiate failed";
    console.error("[paystack initiate]", e);
    return Response.json({ error: message }, { status: 500 });
  }
}
