import { requireAppUrl } from "@/lib/app-url";
import { generatePaymentReference } from "@/lib/payment-reference";
import { createWaveCheckout } from "@/lib/wave";
import { recordPendingPayment } from "@/lib/xano";

export const runtime = "nodejs";

type WaveInitBody = {
  amountFCFA?: number;
  clientReference?: string;
  successUrl?: string;
  errorUrl?: string;
  email?: string;
  enrollmentId?: string;
  metadata?: Record<string, string | number | boolean | null>;
};

export async function POST(request: Request): Promise<Response> {
  try {
    const raw = await request.text();
    let parsed: unknown;
    try {
      parsed = raw.length > 0 ? (JSON.parse(raw) as unknown) : {};
    } catch {
      return Response.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const body = parsed as WaveInitBody;
    const amountFCFA =
      typeof body.amountFCFA === "number" && Number.isFinite(body.amountFCFA)
        ? body.amountFCFA
        : NaN;

    if (!Number.isFinite(amountFCFA) || amountFCFA <= 0) {
      return Response.json({ error: "Valid amountFCFA is required" }, { status: 400 });
    }

    const base = requireAppUrl();
    const reference =
      typeof body.clientReference === "string" &&
      body.clientReference.trim().length > 0
        ? body.clientReference.trim()
        : generatePaymentReference();

    const successUrl =
      typeof body.successUrl === "string" && body.successUrl.startsWith("http")
        ? body.successUrl
        : `${base}/dashboard/payments?status=success`;
    const errorUrl =
      typeof body.errorUrl === "string" && body.errorUrl.startsWith("http")
        ? body.errorUrl
        : `${base}/dashboard/payments?status=error`;

    try {
      await recordPendingPayment({
        reference,
        amountFcfa: amountFCFA,
        provider: "wave",
        email:
          typeof body.email === "string" ? body.email.trim() : undefined,
        enrollmentId:
          typeof body.enrollmentId === "string" ? body.enrollmentId : undefined,
        successUrl,
        errorUrl,
        metadata: body.metadata,
      });
    } catch (e) {
      console.error("[wave initiate] Xano pending record", e);
    }

    const session = await createWaveCheckout({
      amountFCFA,
      errorUrl,
      successUrl,
      clientReference: reference,
    });

    return Response.json({
      waveLaunchUrl: session.wave_launch_url,
      reference,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Wave initiate failed";
    console.error("[wave initiate]", e);
    return Response.json({ error: message }, { status: 500 });
  }
}
